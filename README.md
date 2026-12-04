# Behavioral Intelligence & Communication Atlas (v2)

A bright, executive-research Next.js encyclopedia uniting embodied communication mastery (**The Dojo**), corporate behavioral literacy & counter-play (**The Pit**), and an I–Thou relational boundary track (**The Sanctuary**).

## Architecture Overview

- **Encyclopedia Wings (`/`, `/dojo`, `/pit`, `/sanctuary`, `/glossary`):**
  - **Atlas (`/`):** Pinned 9-Rung Contemplation Seed (chanting & meditation companion across all 648 rungs), Wing Registry (including an extensible slot for *Power Dynamics* in `src/lib/shelves.js`), and 4-Stage Mastery Matrix linking all three tracks.
  - **The Dojo (`/dojo`):** 100% Native React v2 across all four belts (`24` weeks, `72` deepened parts, `648` Socratic 9-Rung prompts, `24` bespoke playable pictorial philosophy models, interactive labs, and zero iframes):
    - **White Belt (`/dojo/white`):** `W1`–`W6` · Guard & Regulate (`162` rungs, somatic body map, triage flash-drill, edited-self linter, branching 3-push sparring, 4-dialect scripts).
    - **Blue Belt (`/dojo/blue`):** `B1`–`B6` · Read & Bond (`162` rungs, baseline vs. cluster classifier, currency & hidden-need decoders, 3-conversation fixer-trap lab, empathy membrane, initiation traffic-light drill, Read & Bond Grid).
    - **Brown Belt (`/dojo/brown`):** `Br1`–`Br6` · Word, Reveal & Steer (`162` rungs, Face-Wrap ask linter, 7-scenario message/metamessage simulator, bilingual US/Rioplatense/Spain weight explorer, 45s compressor, Why→What reframer, 4-phase rupture & renovation simulator).
    - **Black Belt (`/dojo/black`):** `Bk1`–`Bk6` · Systems & Bridges (`162` rungs + v4.3 merged `7` Seams & `5` Drop-the-Rope exits, 20-entry 6-field Codex, 4-scenario steering simulator, Steer & Guard Grid, 5-stage Capstone Gauntlet).
  - **The Pit (`/pit`):** 12-module *Six-Minute X-Ray + Ellipsis Manual* curriculum (`M01`–`M12`) with lazy-loaded interactive simulators, inline canonical term popovers, 6MX vs. Ellipsis cross-text reconciliations, Layer 2 calibration labs, Layer 3 epistemic science drawers, interactive **12-Module DAG** (`/pit/dag`), **6-Field Asymmetric Codex** (`/pit/codex`), and **Field Post-Mortems** (`/pit/post-mortems`).
  - **The Sanctuary (`/sanctuary`):** Native React v4.4 I–Thou track (`L1`–`L4`, 13 modules `S1.1`–`S4.3`), 4 calm pictorial models, 7 firewall cautions, Relational Immunity Map, and 3-Line Sanctuary Journal.
  - **Canonical Glossary (`/glossary`):** Searchable 81-term 5-primitive ontology explorer (`Sensor`, `Interpreter`, `Bridge`, `Actuator`, `Audit`) with `relatedTerms` traversal.
- **Global Tools:** `⌘K` / `/` Command Palette across all 24 weeks and 72 parts, subtle Daylight/Evening theme toggle (defaults to daylight), and pull-up **648-Rung Contemplation Studio** drawer.

## Personal Passcode & Zero-Cost Vercel Cloud Sync

The entire encyclopedia is openly readable without a password. Personal editing, 9-Rung notes across all four belts, practice seed pinning, drill progress, custom Codex cards, Post-Mortems, and Sanctuary journals are gated behind a personal passcode and synced via **Vercel Private Blob** (`@vercel/blob`, `access: 'private'`).

### Environment Variables (Vercel Project Settings)

1. **`WORKSTATION_PASSCODE`**: Your personal unlock passcode (in local development without this variable set, `"local"` works as a dev fallback).
2. **`WORKSTATION_SESSION_SECRET`** *(optional)*: Dedicated HMAC cookie-signing secret (falls back to `WORKSTATION_PASSCODE` if omitted).
3. **Private Vercel Blob Store**: In your Vercel dashboard → **Storage → Create Blob Store (Private)** and connect it to this project. Vercel automatically injects `BLOB_READ_WRITE_TOKEN` (or OIDC `BLOB_STORE_ID`).

## Local Development

```bash
npm install
WORKSTATION_PASSCODE=your-passcode npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
