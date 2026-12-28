# Styles

A curated, self-contained library of web design systems, live React templates, and exact AI build prompts — built so developers can preview, compare, and drop distinct visual directions straight into any project.

![Styles template gallery visual photocopy](./assets/styles-preview.jpg)

> Visual overview of styles `01`–`06` (`Swiss Minimalism`, `Dark Futuristic`, `Editorial Live`, `Neon Noir`, `Aurora Glass`, `Solstice Horizon`). **Slate Workspace (`07`)** is also included in the live app and listed below. *(Stylized preview mockup — run the dev server for full interactive templates.)*

---

## Why This Repo Exists

Most teams end up choosing between two slow paths when starting a new web project:

1. **Building aesthetics from scratch** — spending days picking color palettes, spacing rhythm, typography pairings, motion, and responsive breakpoints before shipping any real feature.
2. **Reusing generic UI kits** — shipping sites that all look indistinguishable from every other SaaS landing page.

**Styles** bridges that gap. Each template is a complete, multi-section, interactive visual direction — isolated in its own folder with standalone CSS tokens and zero leakage into the host app — paired with an exact prompt so you can either copy the code directly or recreate/adapt the style for any domain.

---

## Purpose & Design Principles

- **Pick visually, inspect thoroughly:** Browse every style in `Grid` or `List` mode, search by name or typography, and open any template in a **full-bleed viewer** with `Full` / `Tablet` / `Mobile` toggles, copyable color hex tokens, and quick switcher tabs.
- **Drop-in portability:** Every template lives in its own folder under `styles/src/templates/<name>/` with a standalone `styles/tokens.css` (colors, fonts, radii, glows) and strictly scoped class prefixes (`.sws-*`, `.fut-*`, `.edl-*`, `.nnr-*`, `.aur-*`, `.sol-*`, `.slt-*`).
- **True container responsiveness:** Templates use CSS `@container` queries instead of viewport `@media` queries, so they reflow accurately inside both preview frames and real embedded layouts.
- **Prompt parity:** Every template ships with an exact, copy-paste-ready Markdown prompt inside `styles/prompts/` matching the real tokens, sections, effects, and interactions.

---

## Available Templates

| # | Name | Style Direction | Palette | Folder | Prompt |
|---|---|---|---|---|---|
| 01 | **Swiss Minimalism** | International Typographic Style — 12-column hairline grid, `0px` radius, flush-left type, signal red accent | `#FFFFFF` `#F5F5F3` `#0A0A0A` `#E10600` | [swiss/](styles/src/templates/swiss/) | [01-swiss-minimalism.md](styles/prompts/01-swiss-minimalism.md) |
| 02 | **Dark Futuristic** | Obsidian void, silver-blue rim-lit eclipse arc, reticle framing, animated dot-matrix wave canvas | `#03040A` `#0B0E18` `#F7F8FC` `#CFD9FF` | [futuristic/](styles/src/templates/futuristic/) | [02-dark-futuristic.md](styles/prompts/02-dark-futuristic.md) |
| 03 | **Editorial Live** | Warm ivory serif display, crosshair catalog marks, pointer-parallax cast-glass & travertine hero | `#F6F2EC` `#E2D8C9` `#C59A72` `#1C1917` | [editorial/](styles/src/templates/editorial/) | [03-editorial-live.md](styles/prompts/03-editorial-live.md) |
| 04 | **Neon Noir** | Obsidian violet & electric purple, halftone pixel ring, selective gradient type, animated CLI terminal | `#05030A` `#2E1065` `#A855F7` `#D946EF` | [neon-noir/](styles/src/templates/neon-noir/) | [04-neon-noir.md](styles/prompts/04-neon-noir.md) |
| 05 | **Aurora Glass** | Pearl white, lavender, violet & ice blue frosted stage, 3D AI core orb, orbiting cards & SaaS dashboard | `#F8F7FC` `#C4B5FD` `#7C3AED` `#BAE6FD` | [aurora-glass/](styles/src/templates/aurora-glass/) | [05-aurora-glass.md](styles/prompts/05-aurora-glass.md) |
| 06 | **Solstice Horizon** | Midnight black, burnt orange & warm ivory, eclipsed planet slides, parallax mountains, story timeline | `#070606` `#D96B27` `#F5A453` `#F6EFE4` | [solstice/](styles/src/templates/solstice/) | [06-solstice-horizon.md](styles/prompts/06-solstice-horizon.md) |
| 07 | **Slate Workspace** | Notion-inspired modular docs & agent OS, interactive dual editor windows, Context Hub, fanned deck | `#FFFFFF` `#F7F6F3` `#191918` `#2383E2` | [notion-workspace/](styles/src/templates/notion-workspace/) | [07-slate-workspace.md](styles/prompts/07-slate-workspace.md) |

Browse all prompts at once in [styles/prompts/README.md](styles/prompts/README.md).

---

## Repository Structure

```text
Styles/
├── assets/
│   └── styles-preview.jpg          # Visual overview photocopy for this README
├── vercel.json                     # Vercel config when deploying from repo root
├── README.md                       # You are here
└── styles/                         # Vite + React 19 application
    ├── index.html                  # Google Fonts (Inter, Instrument Serif, Plus Jakarta Sans, JetBrains Mono)
    ├── package.json
    ├── vercel.json                 # Vercel config when Root Directory is set to "styles"
    ├── prompts/                    # Exact build prompts for every template
    │   ├── README.md
    │   └── 01..07-*.md
    └── src/
        ├── App.jsx                 # Gallery shell, Grid/List toggle, search & full-bleed viewer
        ├── components/             # Header, Hero, TemplateCard, TemplateGrid, TemplateViewer, Icons
        ├── data/templates.js       # Central list aggregating each template's meta.js
        ├── styles/                 # Gallery shell styles (landing.css, viewer.css)
        └── templates/
            ├── index.js            # Component registry mapping id -> component
            └── <template-name>/
                ├── index.js        # Public exports (component + meta)
                ├── meta.js         # Name, palette, typography, grid, style notes
                ├── <Main>.jsx      # Hero and primary interactive layout
                ├── sections/       # Scrollable extra sections
                ├── assets/         # Template-local images (if any)
                └── styles/
                    ├── tokens.css  # Standalone CSS variables (safe to copy anywhere)
                    ├── <name>.css  # Main layout styles (@import './tokens.css')
                    └── sections.css
```

---

## Quick Start

> **Important:** The Vite app lives inside the nested `styles/` folder — running `npm run dev` from the repo root will throw `ENOENT: package.json`.

```bash
cd styles
npm install
npm run dev
```

Or run directly from the repository root without changing directories:

```bash
npm --prefix styles run dev
```

### Scripts (inside `styles/`)

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server (`http://localhost:5173`) |
| `npm run build` | Build the production bundle into `styles/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint (with React Hooks & React Compiler checks) |

---

## How Developers Reuse a Style

### Option A — Copy the standalone CSS tokens
Copy `styles/src/templates/<name>/styles/tokens.css` into any React, Next.js, Astro, Vite, or plain HTML/CSS project. Every token uses a unique prefix (for example `--sws-*`, `--aur-*`, `--slt-*`) so it never clashes with existing styles.

### Option B — Copy the whole React template folder
Copy `styles/src/templates/<name>/` into your React app and render its exported component from `index.js`. All styles, icons, interactive states, sections, and local assets travel inside that one folder.

### Option C — Rebuild with the exact AI prompt
Open the matching file under `styles/prompts/`, copy the fenced prompt block, and adapt the brand name, copy, or domain for your own product.

---

## Adding a New Template

1. Create a folder: `styles/src/templates/<name>/` with `index.js`, `meta.js`, `<Main>.jsx`, `sections/`, and `styles/tokens.css` + `styles/<name>.css` + `styles/sections.css`.
2. Scope all CSS tokens and class names with a unique 3-letter prefix (do **not** depend on global `--font-*` variables from `src/index.css`).
3. Use `@container` queries instead of `@media` queries so the viewer's `Full` / `Tablet` / `Mobile` switcher reflows cleanly.
4. Register the new component in `styles/src/templates/index.js` and its metadata in `styles/src/data/templates.js`.
5. Add a matching prompt file in `styles/prompts/` and update the tables in both READMEs.
6. Run `npm --prefix styles run lint && npm --prefix styles run build` to verify zero errors.

---

## Deployment (Vercel)

Both deployment layouts are preconfigured with SPA rewrites to `/index.html`:

- **Repo root (`Styles/`)**: Uses root [vercel.json](vercel.json) (`buildCommand: npm --prefix styles run build`, `outputDirectory: styles/dist`).
- **Root Directory set to `styles`**: Uses [styles/vercel.json](styles/vercel.json) (`buildCommand: npm run build`, `outputDirectory: dist`).

---

## Tech Stack

- **React 19** with **React Compiler** (`babel-plugin-react-compiler`)
- **Vite 8**
- **Vanilla Scoped CSS** with CSS Custom Properties & Container Queries (`@container`)
- **ESLint 10**
- Zero runtime UI framework dependencies — lightweight and portable
