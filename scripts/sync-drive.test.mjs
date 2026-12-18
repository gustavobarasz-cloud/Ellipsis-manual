import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  inferMimeType,
  parseDriveMutationResult,
  planMirrorSync,
  resolveResearchDownloadSpec,
} from './sync-drive.mjs';

describe('scripts/sync-drive helpers', () => {
  describe('inferMimeType', () => {
    it('maps JS/Markdown and repo config files to text/plain so Drive previews them cleanly', () => {
      assert.equal(inferMimeType('src/app/page.jsx'), 'text/plain');
      assert.equal(inferMimeType('src/lib/rungs.js'), 'text/plain');
      assert.equal(inferMimeType('scripts/sync-drive.mjs'), 'text/plain');
      assert.equal(inferMimeType('README.md'), 'text/plain');
      assert.equal(inferMimeType('.gitignore'), 'text/plain');
      assert.equal(inferMimeType('.github/workflows/sync-drive.yml'), 'text/plain');
    });

    it('maps web, json, css, pdf, and csv formats accurately and returns null for unknown binaries', () => {
      assert.equal(inferMimeType('package.json'), 'application/json');
      assert.equal(inferMimeType('src/app/globals.css'), 'text/css');
      assert.equal(inferMimeType('notes/paper.pdf'), 'application/pdf');
      assert.equal(inferMimeType('notes/data.csv'), 'text/csv');
      assert.equal(inferMimeType('assets/archive.bin'), null);
    });
  });

  describe('parseDriveMutationResult', () => {
    it('parses JSON output and plain-text gdrive mutate output', () => {
      assert.deepEqual(
        parseDriveMutationResult('{"id":"abc123","modifiedTime":"2026-12-18T18:00:00Z"}'),
        { id: 'abc123', modifiedTime: '2026-12-18T18:00:00Z' },
      );

      assert.deepEqual(
        parseDriveMutationResult('Created folder: repo-mirror (ID: 1UgIX6RVt7FEcMithYea0zJicxskcy5Ea)'),
        { id: '1UgIX6RVt7FEcMithYea0zJicxskcy5Ea', modifiedTime: null },
      );
    });
  });

  describe('planMirrorSync', () => {
    it('classifies uploads, skips, updates, force updates, removed files, duplicates, and deepest-first orphaned dirs', () => {
      const trackedFiles = [
        { relPath: 'README.md', sha256: 'hash-readme', size: 100 },
        { relPath: 'src/app/page.jsx', sha256: 'hash-page-v2', size: 220 },
        { relPath: 'src/new/Widget.jsx', sha256: 'hash-widget', size: 80 },
      ];

      const remoteFiles = [
        {
          id: 'id-readme',
          relPath: 'README.md',
          modifiedTime: '2026-12-18T10:00:00Z',
          size: '100',
        },
        {
          id: 'id-page-old',
          relPath: 'src/app/page.jsx',
          modifiedTime: '2026-12-18T09:00:00Z',
          size: '200',
        },
        {
          id: 'id-page-newest',
          relPath: 'src/app/page.jsx',
          modifiedTime: '2026-12-18T11:00:00Z',
          size: '200',
        },
        {
          id: 'id-stale',
          relPath: 'old/legacy/notes.md',
          modifiedTime: '2026-12-17T08:00:00Z',
          size: '42',
        },
      ];

      const remoteDirs = [
        { id: 'dir-src', relPath: 'src', modifiedTime: '2026-12-18T10:00:00Z' },
        { id: 'dir-src-app', relPath: 'src/app', modifiedTime: '2026-12-18T10:00:00Z' },
        { id: 'dir-old', relPath: 'old', modifiedTime: '2026-12-17T08:00:00Z' },
        { id: 'dir-old-legacy', relPath: 'old/legacy', modifiedTime: '2026-12-17T08:00:00Z' },
      ];

      const manifest = {
        version: 1,
        files: {
          'README.md': {
            id: 'id-readme',
            sha256: 'hash-readme',
            size: 100,
            modifiedTime: '2026-12-18T10:00:00Z',
          },
          'src/app/page.jsx': {
            id: 'id-page-newest',
            sha256: 'hash-page-v1',
            size: 200,
            modifiedTime: '2026-12-18T11:00:00Z',
          },
        },
      };

      const plan = planMirrorSync({
        trackedFiles,
        remoteFiles,
        remoteDirs,
        manifest,
        force: false,
      });

      assert.deepEqual(plan.neededDirs, ['src', 'src/app', 'src/new']);
      assert.deepEqual(plan.skips, [
        {
          relPath: 'README.md',
          fileId: 'id-readme',
          sha256: 'hash-readme',
          size: 100,
          modifiedTime: '2026-12-18T10:00:00Z',
        },
      ]);
      assert.deepEqual(plan.updates, [
        {
          relPath: 'src/app/page.jsx',
          fileId: 'id-page-newest',
          sha256: 'hash-page-v2',
          size: 220,
        },
      ]);
      assert.deepEqual(plan.uploads, [
        {
          relPath: 'src/new/Widget.jsx',
          sha256: 'hash-widget',
          size: 80,
        },
      ]);
      assert.deepEqual(plan.trashFiles, [
        { relPath: 'old/legacy/notes.md', id: 'id-stale', reason: 'removed' },
        { relPath: 'src/app/page.jsx', id: 'id-page-old', reason: 'duplicate' },
      ]);
      assert.deepEqual(plan.trashDirs, [
        { relPath: 'old/legacy', id: 'dir-old-legacy', reason: 'orphaned' },
        { relPath: 'old', id: 'dir-old', reason: 'orphaned' },
      ]);

      // Verify --force turns skips into updates and external remote modifiedTime drift triggers update
      const forcedPlan = planMirrorSync({
        trackedFiles: [{ relPath: 'README.md', sha256: 'hash-readme', size: 100 }],
        remoteFiles: [
          {
            id: 'id-readme',
            relPath: 'README.md',
            modifiedTime: '2026-12-18T10:00:00Z',
            size: '100',
          },
        ],
        remoteDirs: [],
        manifest,
        force: true,
      });
      assert.deepEqual(forcedPlan.skips, []);
      assert.equal(forcedPlan.updates.length, 1);

      const driftedPlan = planMirrorSync({
        trackedFiles: [{ relPath: 'README.md', sha256: 'hash-readme', size: 100 }],
        remoteFiles: [
          {
            id: 'id-readme',
            relPath: 'README.md',
            modifiedTime: '2026-12-18T12:00:00Z',
            size: '100',
          },
        ],
        remoteDirs: [],
        manifest,
        force: false,
      });
      assert.equal(driftedPlan.updates.length, 1);
    });
  });

  describe('resolveResearchDownloadSpec', () => {
    const destRoot = '/tmp/research-dest';

    it('downloads regular files directly and exports Google Workspace files without double extensions', () => {
      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'studies/reading-notes.pdf', mimeType: 'application/pdf' },
          destRoot,
        ),
        {
          action: 'download',
          relPath: 'studies/reading-notes.pdf',
          outPath: path.join(destRoot, 'studies/reading-notes.pdf'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'notes/gemini-summary.md', mimeType: 'text/markdown' },
          destRoot,
        ),
        {
          action: 'download',
          relPath: 'notes/gemini-summary.md',
          outPath: path.join(destRoot, 'notes/gemini-summary.md'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'diagrams/model.png', mimeType: 'image/png' },
          destRoot,
        ),
        {
          action: 'download',
          relPath: 'diagrams/model.png',
          outPath: path.join(destRoot, 'diagrams/model.png'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'gemini-deep-research', mimeType: 'application/vnd.google-apps.document' },
          destRoot,
        ),
        {
          action: 'export',
          format: 'md',
          relPath: 'gemini-deep-research.md',
          outPath: path.join(destRoot, 'gemini-deep-research.md'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'notes.md', mimeType: 'application/vnd.google-apps.document' },
          destRoot,
        ),
        {
          action: 'export',
          format: 'md',
          relPath: 'notes.md',
          outPath: path.join(destRoot, 'notes.md'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'rubric-matrix', mimeType: 'application/vnd.google-apps.spreadsheet' },
          destRoot,
        ),
        {
          action: 'export',
          format: 'csv',
          relPath: 'rubric-matrix.csv',
          outPath: path.join(destRoot, 'rubric-matrix.csv'),
        },
      );

      assert.deepEqual(
        resolveResearchDownloadSpec(
          { relPath: 'research-deck', mimeType: 'application/vnd.google-apps.presentation' },
          destRoot,
        ),
        {
          action: 'export',
          format: 'pdf',
          relPath: 'research-deck.pdf',
          outPath: path.join(destRoot, 'research-deck.pdf'),
        },
      );

      const skipped = resolveResearchDownloadSpec(
        { relPath: 'shortcut-item', mimeType: 'application/vnd.google-apps.shortcut' },
        destRoot,
      );
      assert.equal(skipped.action, 'skip');
      assert.equal(skipped.relPath, 'shortcut-item');
    });
  });
});
