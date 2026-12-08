# Behavioral Intelligence & Communication Atlas (v3)

A bright, executive-research Next.js encyclopedia uniting embodied communication mastery plus Chase Hughes's *Six-Minute X-Ray*, *The Ellipsis Manual*, and *Training Planner 1* directly inside **The Dojo**, alongside an I–Thou relational boundary track in **The Sanctuary**.

## Architecture Overview

- **Encyclopedia Wings (`/`, `/dojo`, `/sanctuary`, `/glossary`):**
  - **Atlas (`/`):** Pinned 9-Rung Contemplation Seed (chanting & meditation companion across all 648 rungs), Wing Registry (including an extensible slot for *Power Dynamics* in `src/lib/shelves.js`), and 4-Stage Mastery Matrix (`Dojo ↔ Sanctuary`).
  - **The Dojo (`/dojo`):** 100% Native React curriculum across four belts (`24` weeks, `72` deepened parts, `648` Socratic 9-Rung prompts, `24` bespoke playable pictorial models), seamlessly integrating `17` extended `6MX` / `Ellipsis Manual` / `Training Planner 1` parts (`Part 4` / `Part 5`), `12` interactive module simulators (`M01`–`M12`), `52`-week drill checklists, and Layer 2 calibration labs inside every week's `Drills & Lab`:
    - **White Belt (`/dojo/white`):** `W1`–`W6` · Guard & Regulate (`162` rungs, somatic body map, baseline calibration, Hughes's 5 Authority Pillars, Evergreen rules, triage flash-drill, edited-self linter, branching 3-push sparring, 4-dialect scripts).
    - **Blue Belt (`/dojo/blue`):** `B1`–`B6` · Read & Bond (`162` rungs, 123-Cell BToE `B/D/A` & `11+` group cluster classifier, 15 Verbal Stress Indicators, Decision Map© + FATE + Social Stability Scale + Locus of Control + Sensory Preferences, **6MX Quadrant (`Df/Nds/Dec/Lp`) & Behavior Compass** + 4-Phase Training Plan inside the Read & Bond Grid).
    - **Brown Belt (`/dojo/brown`):** `Br1`–`Br6` · Word, Reveal & Steer (`162` rungs, micro-compliance tuning, FIC, 7 Gestural Markers `OP/SP/EP/IP`, Face-Wrap ask linter, bilingual US/Rioplatense/Spain weight explorer, **Hourglass Method** & 9 Elicitation Techniques, Deficit Awareness & Behavioral Entrainment, 4-phase rupture & renovation simulator).
    - **Black Belt (`/dojo/black`):** `Bk1`–`Bk6` · Systems & Bridges (`162` rungs + v4.3 merged `7` Seams & `5` Drop-the-Rope exits, **29-card Master 6-Field Codex** across all four belt stages, 8-Step Ellipsis Chain defense, Spatial Room Engineering & Handler's Code, **Epistemic Audits** covering MKUltra/MONARCH/Hypnosis/Fractionation/Amnesia extreme chapters, Steer & Guard Grid, 5-stage Capstone Gauntlet).
    - **Field Post-Mortems (`/dojo/post-mortems`):** Private post-encounter debrief log linked to all 24 Dojo weeks (`W1`–`Bk6`) with backward compatibility for legacy `M01`–`M12` logs.
  - **The Sanctuary (`/sanctuary`):** Native React v4.4 I–Thou track (`L1`–`L4`, 13 modules `S1.1`–`S4.3`), 4 calm pictorial models, 7 firewall cautions, Relational Immunity Map, and 3-Line Sanctuary Journal.
  - **Canonical Glossary (`/glossary`):** Searchable `93`-term 5-primitive ontology explorer (`Sensor`, `Interpreter`, `Bridge`, `Actuator`, `Audit`) routing directly to each concept's home Dojo week and supporting `relatedTerms` traversal.
- **Retired `/pit/*` Compatibility Redirects:** `/pit`, `/pit/dag` → `/dojo`; `/pit/codex` → `/dojo/black?week=CODEX`; `/pit/post-mortems` → `/dojo/post-mortems`; `/pit/[moduleId]` → exact integrated Dojo week & part.
- **Global Tools:** `⌘K` / `/` Command Palette across all 24 weeks, 17 integrated `6MX`/`EM` parts, Epistemic Audits, 29 Master Codex entries, Sanctuary, and 93 Glossary terms; Daylight/Evening theme toggle; and pull-up **648-Rung Contemplation Studio** drawer.

## Personal Passcode & Zero-Cost Vercel Cloud Sync

The entire encyclopedia is openly readable without a password. Personal editing, 9-Rung notes across all four belts, Part notes, 52-week TP1 drill completion checkboxes, practice seed pinning, custom Codex cards, Post-Mortems, and Sanctuary journals are gated behind a personal passcode and synced via **Vercel Private Blob** (`@vercel/blob`, `access: 'private'`).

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
