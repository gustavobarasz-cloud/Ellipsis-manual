# Google Drive Mirror & Gemini Research Inbox

This repository keeps **GitHub (`gustavobarasz-cloud/Ellipsis-manual`) as the single source of truth** and maintains a clean, conflict-free mirror inside Google Drive under **`My Drive > 06 App Projects > Ellipsis Manual`**.

## Folder Structure

| Folder | Drive URL | Purpose |
|---|---|---|
| **Ellipsis Manual** (root) | https://drive.google.com/drive/folders/1JkStAm6x9MzXs5BAXik1-aksF_OPim6d | Pinned to Antigravity project resources (`drive-sync.config.json`) |
| **`research-inbox/`** | https://drive.google.com/drive/folders/1sfWqg3RdINRiE4en0HuyX5sBDLWSXKjp | Drop Google Gemini Deep Research Docs, PDFs, Markdown, or notes here — sync never overwrites it |
| **`repo-mirror/`** | https://drive.google.com/drive/folders/1UgIX6RVt7FEcMithYea0zJicxskcy5Ea | Full mirror of every git-tracked file in the repository (no `.git/` or `node_modules/`) |

> **Why `.git` is never placed in Google Drive:** Putting a live `.git` directory inside a cloud-sync folder causes file-locking races and repository corruption. Mirroring only the tracked files into `repo-mirror/` keeps GitHub clean and ensures sync never touches your uploaded Gemini research files in `research-inbox/`.

---

## Using the Gemini Research Inbox (`research-inbox/`)

1. Drop or save Google Gemini Deep Research outputs, Google Docs, PDFs, Markdown files, or notes directly into [`research-inbox/`](https://drive.google.com/drive/folders/1sfWqg3RdINRiE4en0HuyX5sBDLWSXKjp) from any device.
2. Ask Antigravity in this project to read the new research — the `Ellipsis Manual/` folder is pinned to the project resources, so future conversations in this project can access it automatically.
3. Or pull files locally into `.drive-research-inbox/` (gitignored; Google Docs auto-export to `.md`, Sheets to `.csv`, Slides to `.pdf`, and regular files download verbatim):

```bash
npm run drive:pull-research -- --list    # Preview files currently in research-inbox/
npm run drive:pull-research              # Download/export into .drive-research-inbox/
```

---

## Built-in Antigravity Sync (`scripts/sync-drive.mjs`)

Uses the connected `gdrive` CLI directly (no extra secrets required):

```bash
npm run drive:status             # Check tracked vs. mirrored diff & research-inbox files
npm run drive:push -- --dry-run  # Preview uploads/updates/trashes
npm run drive:push               # Incrementally mirror all git-tracked files to repo-mirror/
npm run test:drive-sync          # Run unit tests (Node built-in test runner)
```

Incremental skip state is tracked in `.drive-sync-manifest.json` inside the root `Ellipsis Manual/` folder (outside `repo-mirror/`).

---

## Automatic Sync on Every Push to `main` (GitHub Actions)

[`.github/workflows/sync-drive.yml`](../.github/workflows/sync-drive.yml) automatically mirrors `main` to `repo-mirror/` via `rclone` on every push to `main` (and via manual `workflow_dispatch`). Until the secret below is configured, the workflow exits cleanly with a notice so Actions stays green.

### One-Time 3-Step Activation

1. **Generate an `rclone` Google Drive OAuth token on your machine** (or reuse the same token if you already generated one for `Elemental Meditation`):
   - Install `rclone` locally if needed (`brew install rclone` / `winget install Rclone.Rclone` / `sudo apt install rclone`).
   - Run:
     ```bash
     rclone authorize "drive"
     ```
   - Sign in with your Google account (`gustavobarasz@gmail.com`) and copy the single-line JSON token printed between `Paste the following into your remote machine --->` and `<---End paste` (starting with `{"access_token":...}`).
2. **Add the GitHub repository secret:**
   - Open **GitHub → `gustavobarasz-cloud/Ellipsis-manual` → Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `RCLONE_GDRIVE_TOKEN`
   - Value: paste the JSON token from step 1.
   *(Optional: if you ever use your own Google Cloud OAuth client ID/secret with `rclone authorize`, also add `RCLONE_GDRIVE_CLIENT_ID` and `RCLONE_GDRIVE_CLIENT_SECRET`.)*
3. **Test it:**
   - Open **Actions → Sync to Google Drive → Run workflow** (or push any commit to `main`).
   - Future pushes to `main` from anywhere will automatically keep `repo-mirror/` updated without touching `research-inbox/`.
