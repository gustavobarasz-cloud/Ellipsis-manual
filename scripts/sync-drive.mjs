#!/usr/bin/env node
import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_REPO_ROOT = path.resolve(__dirname, '..');

const FOLDER_MIME = 'application/vnd.google-apps.folder';
const DEFAULT_CONCURRENCY = 6;
const MAX_CONCURRENCY = 16;
const MAX_ATTEMPTS = 3;

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.mts',
  '.cts',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.md',
  '.txt',
  '.yml',
  '.yaml',
  '.toml',
  '.gradle',
  '.properties',
  '.pro',
  '.bat',
  '.sh',
  '.py',
  '.java',
  '.gitignore',
]);

const TEXT_BASENAMES = new Set(['.gitignore', 'gradlew']);

const MIME_BY_EXTENSION = {
  '.json': 'application/json',
  '.css': 'text/css',
  '.html': 'text/html',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.jar': 'application/java-archive',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv',
};

const WORKSPACE_EXPORT_MAP = {
  'application/vnd.google-apps.document': { action: 'export', format: 'md', ext: '.md' },
  'application/vnd.google-apps.spreadsheet': { action: 'export', format: 'csv', ext: '.csv' },
  'application/vnd.google-apps.presentation': { action: 'export', format: 'pdf', ext: '.pdf' },
};

export function inferMimeType(filePath) {
  const base = path.basename(filePath);
  if (TEXT_BASENAMES.has(base)) {
    return 'text/plain';
  }
  const ext = path.extname(base).toLowerCase();
  if (TEXT_EXTENSIONS.has(ext)) {
    return 'text/plain';
  }
  return MIME_BY_EXTENSION[ext] ?? null;
}

export function sanitizeDriveSegment(segment) {
  const cleaned = String(segment ?? '')
    .replaceAll('/', '_')
    .replaceAll('\\', '_')
    .replaceAll('\0', '_');
  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return `_${cleaned || 'unnamed'}`;
  }
  return cleaned;
}

export function parseDriveMutationResult(stdout) {
  const trimmed = String(stdout ?? '').trim();
  if (!trimmed) return null;

  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed === 'object' && typeof parsed.id === 'string' && parsed.id) {
      return {
        id: parsed.id,
        modifiedTime: typeof parsed.modifiedTime === 'string' ? parsed.modifiedTime : null,
      };
    }
  } catch {
    // Some gdrive mutate commands print plain text even when --json is passed.
  }

  const parenMatch = trimmed.match(/\(ID:\s*([A-Za-z0-9_-]+)\)/);
  if (parenMatch) {
    return { id: parenMatch[1], modifiedTime: null };
  }

  const bareMatch = trimmed.match(/\bID:\s*([A-Za-z0-9_-]+)/);
  if (bareMatch) {
    return { id: bareMatch[1], modifiedTime: null };
  }

  return null;
}

function compareByNewestThenId(a, b) {
  const aTime = Number.isFinite(Date.parse(a.modifiedTime)) ? Date.parse(a.modifiedTime) : 0;
  const bTime = Number.isFinite(Date.parse(b.modifiedTime)) ? Date.parse(b.modifiedTime) : 0;
  if (bTime !== aTime) return bTime - aTime;
  return String(a.id).localeCompare(String(b.id));
}

function depthOf(relPath) {
  return relPath.split('/').length;
}

export function planMirrorSync({
  trackedFiles,
  remoteFiles,
  remoteDirs = [],
  manifest = null,
  force = false,
}) {
  const canonicalDirs = new Map();
  const trashDirs = [];

  const dirsByPath = new Map();
  for (const dir of remoteDirs) {
    if (!dir?.relPath) continue;
    const list = dirsByPath.get(dir.relPath) ?? [];
    list.push(dir);
    dirsByPath.set(dir.relPath, list);
  }
  for (const [relPath, entries] of dirsByPath) {
    const sorted = [...entries].sort(compareByNewestThenId);
    canonicalDirs.set(relPath, sorted[0]);
    for (let i = 1; i < sorted.length; i++) {
      trashDirs.push({ relPath, id: sorted[i].id, reason: 'duplicate' });
    }
  }

  const canonicalFiles = new Map();
  const trashFiles = [];

  const filesByPath = new Map();
  for (const file of remoteFiles) {
    if (!file?.relPath) continue;
    const list = filesByPath.get(file.relPath) ?? [];
    list.push(file);
    filesByPath.set(file.relPath, list);
  }
  for (const [relPath, entries] of filesByPath) {
    const sorted = [...entries].sort(compareByNewestThenId);
    canonicalFiles.set(relPath, sorted[0]);
    for (let i = 1; i < sorted.length; i++) {
      trashFiles.push({ relPath, id: sorted[i].id, reason: 'duplicate' });
    }
  }

  const trackedPathSet = new Set();
  const neededDirSet = new Set();
  for (const file of trackedFiles) {
    trackedPathSet.add(file.relPath);
    const parts = file.relPath.split('/');
    for (let i = 1; i < parts.length; i++) {
      neededDirSet.add(parts.slice(0, i).join('/'));
    }
  }

  const uploads = [];
  const updates = [];
  const skips = [];

  const manifestFiles = manifest?.files ?? {};
  for (const file of trackedFiles) {
    const remote = canonicalFiles.get(file.relPath);
    if (!remote) {
      uploads.push({ relPath: file.relPath, sha256: file.sha256, size: file.size });
      continue;
    }

    const m = manifestFiles[file.relPath];
    const remoteSizeMatches =
      remote.size !== undefined && remote.size !== null
        ? String(remote.size) === String(file.size)
        : file.size === 0;

    const isUnchanged =
      !force &&
      Boolean(m) &&
      m.id === remote.id &&
      m.sha256 === file.sha256 &&
      String(m.size) === String(file.size) &&
      remoteSizeMatches &&
      Boolean(remote.modifiedTime) &&
      m.modifiedTime === remote.modifiedTime;

    if (isUnchanged) {
      skips.push({
        relPath: file.relPath,
        fileId: remote.id,
        sha256: file.sha256,
        size: file.size,
        modifiedTime: remote.modifiedTime,
      });
    } else {
      updates.push({
        relPath: file.relPath,
        fileId: remote.id,
        sha256: file.sha256,
        size: file.size,
      });
    }
  }

  for (const [relPath, remote] of canonicalFiles) {
    if (!trackedPathSet.has(relPath)) {
      trashFiles.push({ relPath, id: remote.id, reason: 'removed' });
    }
  }

  for (const [relPath, dir] of canonicalDirs) {
    if (!neededDirSet.has(relPath)) {
      trashDirs.push({ relPath, id: dir.id, reason: 'orphaned' });
    }
  }

  const neededDirs = [...neededDirSet].sort((a, b) => {
    const depthDiff = depthOf(a) - depthOf(b);
    return depthDiff !== 0 ? depthDiff : a.localeCompare(b);
  });

  trashFiles.sort((a, b) => a.relPath.localeCompare(b.relPath));

  trashDirs.sort((a, b) => {
    const depthDiff = depthOf(b.relPath) - depthOf(a.relPath);
    return depthDiff !== 0 ? depthDiff : b.relPath.localeCompare(a.relPath);
  });

  return {
    canonicalDirs,
    uploads,
    updates,
    skips,
    trashFiles,
    trashDirs,
    neededDirs,
  };
}

export function resolveResearchDownloadSpec(remoteFile, destRoot) {
  const mimeType = String(remoteFile.mimeType ?? '');
  const rawRelPath = String(remoteFile.relPath ?? remoteFile.name ?? 'unnamed');
  const safeSegments = rawRelPath
    .split('/')
    .filter((s) => s.length > 0)
    .map(sanitizeDriveSegment);

  if (safeSegments.length === 0) {
    safeSegments.push('unnamed');
  }

  const safeRelPath = safeSegments.join('/');
  const resolvedRoot = path.resolve(destRoot);

  if (mimeType === 'application/vnd.google-apps.shortcut') {
    return {
      action: 'skip',
      reason: 'Google Drive shortcut cannot be downloaded directly',
      relPath: safeRelPath,
    };
  }

  const exportInfo = WORKSPACE_EXPORT_MAP[mimeType];
  if (exportInfo) {
    const hasExt = safeRelPath.toLowerCase().endsWith(exportInfo.ext);
    const outRelPath = hasExt ? safeRelPath : `${safeRelPath}${exportInfo.ext}`;
    const outPath = path.resolve(resolvedRoot, outRelPath);
    if (!outPath.startsWith(resolvedRoot + path.sep)) {
      throw new Error(`Refusing unsafe research output path outside ${resolvedRoot}: ${outPath}`);
    }
    return {
      action: 'export',
      format: exportInfo.format,
      relPath: outRelPath,
      outPath,
    };
  }

  if (mimeType.startsWith('application/vnd.google-apps.')) {
    return {
      action: 'skip',
      reason: `Unsupported Google Workspace type (${mimeType})`,
      relPath: safeRelPath,
    };
  }

  const outPath = path.resolve(resolvedRoot, safeRelPath);
  if (!outPath.startsWith(resolvedRoot + path.sep)) {
    throw new Error(`Refusing unsafe research output path outside ${resolvedRoot}: ${outPath}`);
  }
  return {
    action: 'download',
    relPath: safeRelPath,
    outPath,
  };
}

function isAuthError(message) {
  return /\b(401|unauthorized|not logged in|invalid_grant|token expired|revoked)\b/i.test(message);
}

function isTransientError(message) {
  return /\b(429|500|502|503|504|rate.?limit|userRateLimitExceeded|quota|ECONNRESET|ETIMEDOUT|EAI_AGAIN)\b/i.test(
    message,
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function execCommand(bin, args, { cwd = DEFAULT_REPO_ROOT, maxBuffer = 20 * 1024 * 1024 } = {}) {
  const { stdout, stderr } = await execFileAsync(bin, args, {
    cwd,
    maxBuffer,
    encoding: 'utf8',
  });
  return { stdout, stderr };
}

async function runGdrive(args, options = {}) {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      return await execCommand('gdrive', args, options);
    } catch (error) {
      const msg = [error?.message, error?.stderr, error?.stdout].filter(Boolean).join('\n');
      if (isAuthError(msg)) {
        throw new Error(
          `Google Drive authentication error running "gdrive ${args.join(' ')}". Reconnect the gdrive plugin and try again.\n${msg}`,
        );
      }
      if (attempt < MAX_ATTEMPTS && isTransientError(msg)) {
        const delayMs = 1000 * 2 ** (attempt - 1) + Math.floor(Math.random() * 250);
        await sleep(delayMs);
        continue;
      }
      throw new Error(`Command failed: gdrive ${args.join(' ')}\n${msg}`);
    }
  }
  throw new Error('Unreachable retry state');
}

async function runPool(items, concurrency, worker) {
  if (items.length === 0) return [];
  const results = new Array(items.length);
  let nextIndex = 0;
  const workerCount = Math.min(concurrency, items.length);

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (true) {
        const idx = nextIndex++;
        if (idx >= items.length) return;
        results[idx] = await worker(items[idx], idx);
      }
    }),
  );

  return results;
}

async function ensureGdriveAuth() {
  const { stdout, stderr } = await runGdrive(['auth', 'status']);
  const combined = `${stdout}\n${stderr}`.trim();
  if (!/Logged in/i.test(combined)) {
    throw new Error(`gdrive is not logged in:\n${combined}`);
  }
}

async function listFolderJson(folderId) {
  const { stdout } = await runGdrive(['readonly', 'ls', folderId, '--json']);
  const trimmed = stdout.trim();
  if (!trimmed) return [];
  const parsed = JSON.parse(trimmed);
  return Array.isArray(parsed) ? parsed : [];
}

async function getDriveInfo(fileId) {
  const { stdout } = await runGdrive(['readonly', 'info', fileId, '--json']);
  return JSON.parse(stdout);
}

async function walkDriveTree(rootFolderId, concurrency = DEFAULT_CONCURRENCY) {
  const remoteDirs = [];
  const remoteFiles = [];
  const duplicateSubfolders = [];
  const queue = [{ id: rootFolderId, relPrefix: '' }];

  while (queue.length > 0) {
    const batch = queue.splice(0, queue.length);
    const listings = await runPool(batch, concurrency, async (parent) => ({
      parent,
      items: await listFolderJson(parent.id),
    }));

    for (const { parent, items } of listings) {
      const subfoldersByName = new Map();
      for (const item of items) {
        const segment = sanitizeDriveSegment(item.name);
        const relPath = parent.relPrefix ? `${parent.relPrefix}/${segment}` : segment;

        if (item.mimeType === FOLDER_MIME) {
          const entry = {
            id: item.id,
            name: item.name,
            modifiedTime: item.modifiedTime ?? '',
            relPath,
          };
          const list = subfoldersByName.get(relPath) ?? [];
          list.push(entry);
          subfoldersByName.set(relPath, list);
        } else {
          remoteFiles.push({
            id: item.id,
            name: item.name,
            mimeType: item.mimeType ?? '',
            modifiedTime: item.modifiedTime ?? '',
            size: item.size,
            relPath,
          });
        }
      }

      for (const entries of subfoldersByName.values()) {
        const sorted = [...entries].sort(compareByNewestThenId);
        const canonical = sorted[0];
        remoteDirs.push(canonical);
        queue.push({ id: canonical.id, relPrefix: canonical.relPath });
        for (let i = 1; i < sorted.length; i++) {
          duplicateSubfolders.push({
            relPath: sorted[i].relPath,
            id: sorted[i].id,
            reason: 'duplicate',
          });
        }
      }
    }
  }

  return { remoteDirs, remoteFiles, duplicateSubfolders };
}

async function loadConfig(repoRoot) {
  const configPath = path.join(repoRoot, 'drive-sync.config.json');
  const raw = await fsp.readFile(configPath, 'utf8');
  const parsed = JSON.parse(raw);
  for (const key of ['rootFolderId', 'researchInboxFolderId', 'repoMirrorFolderId', 'manifestFileName']) {
    if (!parsed[key]) {
      throw new Error(`Missing required field "${key}" in ${configPath}`);
    }
  }
  return parsed;
}

async function getGitCommit(repoRoot) {
  try {
    const { stdout } = await execCommand('git', ['rev-parse', 'HEAD'], { cwd: repoRoot });
    return stdout.trim() || 'unknown';
  } catch {
    return 'unknown';
  }
}

async function collectTrackedFiles(repoRoot) {
  const { stdout } = await execFileAsync('git', ['ls-files', '-z'], {
    cwd: repoRoot,
    maxBuffer: 20 * 1024 * 1024,
    encoding: 'utf8',
  });
  const relPaths = stdout
    .split('\0')
    .filter((entry) => entry.length > 0)
    .sort((a, b) => a.localeCompare(b));

  const tracked = [];
  for (const relPath of relPaths) {
    const absPath = path.join(repoRoot, relPath);
    let st;
    try {
      st = await fsp.lstat(absPath);
    } catch (err) {
      if (err?.code === 'ENOENT') {
        console.warn(`[warn] Skipping tracked file deleted in working tree: ${relPath}`);
        continue;
      }
      throw err;
    }
    if (st.isSymbolicLink() || !st.isFile()) {
      console.warn(`[warn] Skipping non-regular tracked entry: ${relPath}`);
      continue;
    }
    const buf = await fsp.readFile(absPath);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    tracked.push({
      relPath,
      absPath,
      size: buf.byteLength,
      sha256,
    });
  }
  return tracked;
}

async function readRemoteManifest(config) {
  const rootItems = await listFolderJson(config.rootFolderId);
  const candidates = rootItems
    .filter((item) => item.name === config.manifestFileName && item.mimeType !== FOLDER_MIME)
    .sort(compareByNewestThenId);

  if (candidates.length === 0) {
    return { manifest: null, manifestFileId: null, duplicateManifestIds: [] };
  }

  const canonical = candidates[0];
  const duplicateManifestIds = candidates.slice(1).map((item) => item.id);

  try {
    const { stdout } = await runGdrive(['readonly', 'download', canonical.id, '-o', '-']);
    const parsed = JSON.parse(stdout);
    return {
      manifest: parsed && typeof parsed === 'object' ? parsed : null,
      manifestFileId: canonical.id,
      duplicateManifestIds,
    };
  } catch (err) {
    console.warn(`[warn] Failed to parse existing ${config.manifestFileName}; rebuilding: ${err.message}`);
    return {
      manifest: null,
      manifestFileId: canonical.id,
      duplicateManifestIds,
    };
  }
}

async function writeRemoteManifest(config, manifest, manifestFileId, duplicateManifestIds) {
  const tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'drive-sync-'));
  try {
    const manifestPath = path.join(tmpDir, config.manifestFileName);
    await fsp.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

    if (manifestFileId) {
      await runGdrive([
        'mutate',
        'update',
        manifestFileId,
        manifestPath,
        '--mime-type',
        'application/json',
        '--json',
      ]);
    } else {
      await runGdrive([
        'mutate',
        'upload',
        manifestPath,
        '--parent',
        config.rootFolderId,
        '--mime-type',
        'application/json',
        '--json',
      ]);
    }

    for (const dupId of duplicateManifestIds) {
      await runGdrive(['mutate', 'trash', dupId]);
    }
  } finally {
    await fsp.rm(tmpDir, { recursive: true, force: true });
  }
}

async function ensureFolder(name, parentId) {
  const { stdout, stderr } = await runGdrive(['mutate', 'mkdir', name, '--parent', parentId, '--json']);
  const parsed = parseDriveMutationResult(`${stdout}\n${stderr}`);
  if (parsed?.id) {
    return parsed.id;
  }
  const children = await listFolderJson(parentId);
  const found = children
    .filter((item) => item.mimeType === FOLDER_MIME && item.name === name)
    .sort(compareByNewestThenId)[0];
  if (!found?.id) {
    throw new Error(`Could not resolve folder ID after mkdir "${name}" under ${parentId}`);
  }
  return found.id;
}

async function uploadFileToDrive(absPath, parentDirId, fileName) {
  const args = ['mutate', 'upload', absPath, '--parent', parentDirId];
  const mime = inferMimeType(absPath);
  if (mime) {
    args.push('--mime-type', mime);
  }
  args.push('--json');

  const { stdout, stderr } = await runGdrive(args);
  let res = parseDriveMutationResult(`${stdout}\n${stderr}`);
  if (!res?.id) {
    const siblings = await listFolderJson(parentDirId);
    const match = siblings
      .filter((item) => item.mimeType !== FOLDER_MIME && item.name === fileName)
      .sort(compareByNewestThenId)[0];
    if (!match?.id) {
      throw new Error(`Could not determine uploaded file ID for ${fileName}`);
    }
    res = { id: match.id, modifiedTime: match.modifiedTime ?? null };
  }
  if (!res.modifiedTime) {
    const info = await getDriveInfo(res.id);
    res.modifiedTime = info.modifiedTime ?? '';
  }
  return res;
}

async function updateDriveFile(fileId, absPath) {
  const args = ['mutate', 'update', fileId, absPath];
  const mime = inferMimeType(absPath);
  if (mime) {
    args.push('--mime-type', mime);
  }
  args.push('--json');

  const { stdout, stderr } = await runGdrive(args);
  const res = parseDriveMutationResult(`${stdout}\n${stderr}`);
  let modifiedTime = res?.modifiedTime ?? null;
  if (!modifiedTime) {
    const info = await getDriveInfo(fileId);
    modifiedTime = info.modifiedTime ?? '';
  }
  return { id: fileId, modifiedTime };
}

function driveFolderUrl(id) {
  return `https://drive.google.com/drive/folders/${id}`;
}

function driveFileUrl(id) {
  return `https://drive.google.com/file/d/${id}/view`;
}

function parseCliArgs(argv) {
  const [command = 'status', ...rest] = argv;
  const opts = {
    dryRun: false,
    force: false,
    list: false,
    concurrency: DEFAULT_CONCURRENCY,
    dest: '.drive-research-inbox',
  };

  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i];
    if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--force') {
      opts.force = true;
    } else if (arg === '--list') {
      opts.list = true;
    } else if (arg === '--concurrency') {
      const val = Number.parseInt(rest[++i] ?? '', 10);
      if (!Number.isFinite(val) || val < 1 || val > MAX_CONCURRENCY) {
        throw new Error(`--concurrency must be an integer between 1 and ${MAX_CONCURRENCY}`);
      }
      opts.concurrency = val;
    } else if (arg === '--dest') {
      const val = rest[++i];
      if (!val) throw new Error('--dest requires a directory path');
      opts.dest = val;
    } else if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else {
      throw new Error(`Unknown flag: ${arg}`);
    }
  }

  return { command, opts };
}

function printHelp() {
  console.log(`Usage: node scripts/sync-drive.mjs <command> [options]

Commands:
  status                    Show repo mirror diff & research-inbox summary
  push                      Mirror all git-tracked files into Drive repo-mirror/
    --dry-run               Preview uploads/updates/trashes without mutating Drive
    --force                 Re-update all existing remote files even if unchanged
    --concurrency <N>       Parallel Drive workers (1-${MAX_CONCURRENCY}, default ${DEFAULT_CONCURRENCY})
  pull-research             Download files from Drive research-inbox/ locally
    --dest <dir>            Destination directory (default .drive-research-inbox)
    --list                  List research-inbox files without downloading
    --dry-run               Preview research downloads without writing local files
    --force                 Re-download files even if already present locally
`);
}

async function cmdStatus(repoRoot, config, opts) {
  await ensureGdriveAuth();
  const [trackedFiles, mirrorTree, researchTree, manifestData] = await Promise.all([
    collectTrackedFiles(repoRoot),
    walkDriveTree(config.repoMirrorFolderId, opts.concurrency),
    walkDriveTree(config.researchInboxFolderId, opts.concurrency),
    readRemoteManifest(config),
  ]);

  const plan = planMirrorSync({
    trackedFiles,
    remoteFiles: mirrorTree.remoteFiles,
    remoteDirs: mirrorTree.remoteDirs,
    manifest: manifestData.manifest,
    force: false,
  });

  const trashDirCount = plan.trashDirs.length + mirrorTree.duplicateSubfolders.length;

  console.log('=== Google Drive Sync Status ===');
  console.log(`Root folder:  ${driveFolderUrl(config.rootFolderId)}`);
  console.log(`research-inbox:    ${driveFolderUrl(config.researchInboxFolderId)} (${researchTree.remoteFiles.length} file(s))`);
  console.log(`repo-mirror:  ${driveFolderUrl(config.repoMirrorFolderId)} (${mirrorTree.remoteFiles.length} remote file(s))`);
  console.log('');
  console.log(`Git tracked files:  ${trackedFiles.length}`);
  console.log(`Mirrored & fresh:   ${plan.skips.length}`);
  console.log(`Pending upload:     ${plan.uploads.length}`);
  console.log(`Pending update:     ${plan.updates.length}`);
  console.log(`Pending trash:      ${plan.trashFiles.length} file(s), ${trashDirCount} dir(s)`);

  if (researchTree.remoteFiles.length > 0) {
    console.log('\nResearch Inbox files:');
    for (const f of researchTree.remoteFiles) {
      console.log(`  - ${f.relPath} (${f.size ?? '?'} bytes) [${f.id}]`);
    }
  }
}

async function cmdPush(repoRoot, config, opts) {
  await ensureGdriveAuth();
  console.log(`Scanning local git-tracked files and Drive repo-mirror/ (concurrency=${opts.concurrency})...`);

  const [trackedFiles, mirrorTree, manifestData, commit] = await Promise.all([
    collectTrackedFiles(repoRoot),
    walkDriveTree(config.repoMirrorFolderId, opts.concurrency),
    readRemoteManifest(config),
    getGitCommit(repoRoot),
  ]);

  const trackedByPath = new Map(trackedFiles.map((f) => [f.relPath, f]));
  const plan = planMirrorSync({
    trackedFiles,
    remoteFiles: mirrorTree.remoteFiles,
    remoteDirs: mirrorTree.remoteDirs,
    manifest: manifestData.manifest,
    force: opts.force,
  });

  const allTrashDirs = [...plan.trashDirs, ...mirrorTree.duplicateSubfolders].sort((a, b) => {
    const depthDiff = depthOf(b.relPath) - depthOf(a.relPath);
    return depthDiff !== 0 ? depthDiff : b.relPath.localeCompare(a.relPath);
  });

  const missingDirs = plan.neededDirs.filter((dirPath) => !plan.canonicalDirs.has(dirPath));

  console.log(
    `Plan: ${plan.uploads.length} upload, ${plan.updates.length} update, ${plan.skips.length} skip, ${plan.trashFiles.length} trash file(s), ${allTrashDirs.length} trash dir(s), ${missingDirs.length} mkdir(s)`,
  );

  if (opts.dryRun) {
    for (const d of missingDirs) console.log(`  [dry-run] mkdir ${d}`);
    for (const u of plan.uploads) console.log(`  [dry-run] upload ${u.relPath}`);
    for (const u of plan.updates) console.log(`  [dry-run] update ${u.relPath}`);
    for (const t of plan.trashFiles) console.log(`  [dry-run] trash file (${t.reason}) ${t.relPath}`);
    for (const d of allTrashDirs) console.log(`  [dry-run] trash dir (${d.reason}) ${d.relPath}`);
    return;
  }

  // Create missing directories level-by-level so parent IDs exist first.
  const dirIdByPath = new Map();
  for (const [relPath, dir] of plan.canonicalDirs) {
    dirIdByPath.set(relPath, dir.id);
  }

  const missingByDepth = new Map();
  for (const dirPath of missingDirs) {
    const d = depthOf(dirPath);
    const list = missingByDepth.get(d) ?? [];
    list.push(dirPath);
    missingByDepth.set(d, list);
  }
  const depths = [...missingByDepth.keys()].sort((a, b) => a - b);
  for (const d of depths) {
    const levelDirs = missingByDepth.get(d);
    await runPool(levelDirs, opts.concurrency, async (dirPath) => {
      const lastSlash = dirPath.lastIndexOf('/');
      const parentPath = lastSlash === -1 ? '' : dirPath.slice(0, lastSlash);
      const name = lastSlash === -1 ? dirPath : dirPath.slice(lastSlash + 1);
      const parentId = parentPath ? dirIdByPath.get(parentPath) : config.repoMirrorFolderId;
      if (!parentId) {
        throw new Error(`Missing parent folder ID for "${dirPath}"`);
      }
      const createdId = await ensureFolder(name, parentId);
      dirIdByPath.set(dirPath, createdId);
    });
  }

  const nextManifestFiles = {};
  for (const s of plan.skips) {
    nextManifestFiles[s.relPath] = {
      id: s.fileId,
      sha256: s.sha256,
      size: s.size,
      modifiedTime: s.modifiedTime,
    };
  }

  await runPool(plan.uploads, opts.concurrency, async (item) => {
    const tracked = trackedByPath.get(item.relPath);
    const lastSlash = item.relPath.lastIndexOf('/');
    const parentPath = lastSlash === -1 ? '' : item.relPath.slice(0, lastSlash);
    const fileName = lastSlash === -1 ? item.relPath : item.relPath.slice(lastSlash + 1);
    const parentDirId = parentPath ? dirIdByPath.get(parentPath) : config.repoMirrorFolderId;
    if (!parentDirId) {
      throw new Error(`Missing parent folder ID for file "${item.relPath}"`);
    }
    const uploaded = await uploadFileToDrive(tracked.absPath, parentDirId, fileName);
    nextManifestFiles[item.relPath] = {
      id: uploaded.id,
      sha256: tracked.sha256,
      size: tracked.size,
      modifiedTime: uploaded.modifiedTime,
    };
  });

  await runPool(plan.updates, opts.concurrency, async (item) => {
    const tracked = trackedByPath.get(item.relPath);
    const updated = await updateDriveFile(item.fileId, tracked.absPath);
    nextManifestFiles[item.relPath] = {
      id: updated.id,
      sha256: tracked.sha256,
      size: tracked.size,
      modifiedTime: updated.modifiedTime,
    };
  });

  await runPool(plan.trashFiles, opts.concurrency, async (item) => {
    await runGdrive(['mutate', 'trash', item.id]);
  });

  // Trash directories sequentially deepest-first (deduplicating IDs).
  const trashedDirIds = new Set();
  for (const dir of allTrashDirs) {
    if (trashedDirIds.has(dir.id)) continue;
    await runGdrive(['mutate', 'trash', dir.id]);
    trashedDirIds.add(dir.id);
  }

  const orderedManifestFiles = {};
  for (const key of Object.keys(nextManifestFiles).sort((a, b) => a.localeCompare(b))) {
    orderedManifestFiles[key] = nextManifestFiles[key];
  }

  const nextManifest = {
    version: 1,
    updatedAt: new Date().toISOString(),
    commit,
    files: orderedManifestFiles,
  };

  await writeRemoteManifest(
    config,
    nextManifest,
    manifestData.manifestFileId,
    manifestData.duplicateManifestIds,
  );

  console.log(
    `Done: ${plan.uploads.length} uploaded, ${plan.updates.length} updated, ${plan.skips.length} skipped, ${plan.trashFiles.length} trashed file(s), ${trashedDirIds.size} trashed dir(s).`,
  );
  console.log(`Mirror URL: ${driveFolderUrl(config.repoMirrorFolderId)}`);
}

async function cmdPullResearch(repoRoot, config, opts) {
  await ensureGdriveAuth();
  const destRoot = path.isAbsolute(opts.dest) ? opts.dest : path.resolve(repoRoot, opts.dest);
  const researchTree = await walkDriveTree(config.researchInboxFolderId, opts.concurrency);

  if (researchTree.remoteFiles.length === 0) {
    console.log(`research-inbox is empty (${driveFolderUrl(config.researchInboxFolderId)}).`);
    return;
  }

  if (opts.list) {
    console.log(`research-inbox (${researchTree.remoteFiles.length} file(s)): ${driveFolderUrl(config.researchInboxFolderId)}`);
    for (const f of researchTree.remoteFiles) {
      console.log(
        `  - ${f.relPath} | ${f.size ?? '?'} bytes | ${f.modifiedTime || 'unknown'} | id=${f.id} | ${driveFileUrl(f.id)}`,
      );
    }
    return;
  }

  let downloaded = 0;
  let exported = 0;
  let skipped = 0;

  for (const remote of researchTree.remoteFiles) {
    const spec = resolveResearchDownloadSpec(remote, destRoot);
    if (spec.action === 'skip') {
      console.warn(`[skip] ${spec.relPath}: ${spec.reason}`);
      skipped++;
      continue;
    }

    if (spec.action === 'download' && !opts.force) {
      try {
        const st = await fsp.stat(spec.outPath);
        const remoteMs = Date.parse(remote.modifiedTime);
        const sizeMatches =
          remote.size !== undefined && remote.size !== null
            ? String(st.size) === String(remote.size)
            : st.size === 0;
        if (sizeMatches && Number.isFinite(remoteMs) && st.mtimeMs >= remoteMs) {
          skipped++;
          continue;
        }
      } catch {
        // File does not exist locally yet.
      }
    }

    if (opts.dryRun) {
      console.log(`  [dry-run] ${spec.action} ${remote.relPath} -> ${path.relative(repoRoot, spec.outPath)}`);
      continue;
    }

    await fsp.mkdir(path.dirname(spec.outPath), { recursive: true });
    if (spec.action === 'export') {
      await runGdrive(['readonly', 'export', remote.id, spec.outPath, '--format', spec.format]);
      exported++;
    } else {
      await runGdrive(['readonly', 'download', remote.id, '--out', spec.outPath]);
      downloaded++;
    }
  }

  if (!opts.dryRun) {
    console.log(
      `Research pull complete into ${path.relative(repoRoot, destRoot) || destRoot}: ${downloaded} downloaded, ${exported} exported, ${skipped} skipped.`,
    );
  }
}

export async function main(argv = process.argv.slice(2)) {
  const { command, opts } = parseCliArgs(argv);
  if (opts.help || command === 'help' || command === '--help') {
    printHelp();
    return;
  }

  const repoRoot = DEFAULT_REPO_ROOT;
  const config = await loadConfig(repoRoot);

  if (command === 'status') {
    await cmdStatus(repoRoot, config, opts);
  } else if (command === 'push') {
    await cmdPush(repoRoot, config, opts);
  } else if (command === 'pull-research') {
    await cmdPullResearch(repoRoot, config, opts);
  } else {
    throw new Error(`Unknown command "${command}". Run with --help for usage.`);
  }
}

const isEntrypoint =
  Boolean(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(__filename);

if (isEntrypoint) {
  main().catch((err) => {
    console.error(err?.message ?? err);
    process.exit(1);
  });
}
