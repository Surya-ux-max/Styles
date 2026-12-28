# 07 — Slate Workspace

- **ID:** `notion-workspace`
- **Folder:** `src/templates/notion-workspace/`
- **CSS Prefix:** `.slt-*` / `--slt-*`
- **Palette:** `#FFFFFF` · `#F7F6F3` · `#191918` · `#2383E2`
- **Typography:** `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Slate Workspace** — a clean, calm, Notion-inspired modular docs and agent OS theme with monumental neo-grotesque typography, interactive dual app windows, an orbiting Context Hub, an overlapping colorful teamspace carousel deck, a block playground, pricing, and a 4-column footer.

FOLDER STRUCTURE:
- src/templates/notion-workspace/
  - index.js (export SlateWorkspace, SlateShowcaseDeck, notionMeta)
  - meta.js
  - SlateWorkspace.jsx
  - SlateShowcaseDeck.jsx (overlapping fanned horizontal teamspace carousel with working ← / → arrows)
  - SlateIcons.jsx (monochrome isometric square "S" emblem + clean 1.9px line icons)
  - sections/SlateSections.jsx
  - styles/tokens.css (standalone --slt-* tokens on .slt-page)
  - styles/slate.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --slt-bg: #ffffff
- --slt-paper: #f7f6f3
- --slt-paper-hover: #efefeb
- --slt-ink: #191918
- --slt-muted: #5d5b56
- --slt-dim: #8c8982
- --slt-line: #e9e7e2
- --slt-line-strong: #d5d2cb
- --slt-blue: #2383e2
- --slt-blue-soft: #eef5fc
- --slt-shadow-sm / -md / -lg (soft warm neutral elevations)
- --slt-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- --slt-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --slt-radius-sm: 8px, -md: 12px, -lg: 18px, -pill: 999px

LAYOUT & INTERACTIVE SECTIONS:
1. Iconic 3-Column Centered Navbar: left links (Product, Workflows, Enterprise, Resources), dead-center monochrome square "S" logo mark, right links (Pricing, Request demo, solid black pill "Try Slate").
2. Monumental Centered Hero:
   - Giant tight-tracking headline ("A shared brain for your team and agents.") with a subtle hand-drawn blue (#2383E2) curved SVG underline beneath "shared brain".
   - Concise subtitle + dual pill CTAs ("Get Slate free" black + "Request a demo" warm stone).
   - Pastel sky/cloud showcase frame (soft dissolve at bottom) housing **two interactive overlapping windows**:
     - Left Workspace Window: macOS dots, "Search or ask" input, clickable sidebar pages (Scaling plans, Product roadmap, Weekly notes), collaborator avatar stack, raised document icon badge over gradient cover, toggleable checkboxes, and a real **"+ Add a block task…"** input form.
     - Right Floating AI Agent Window: synced live to the active document page, displaying prompt bubble, completion counter ("Synced · X/Y completed"), and quick page-switcher chips.
3. Trusted Logo Strip (Kestrel, Northstar, Verve, Linearity, Mono Press).
4. Context Hub ("Slate knows what your agents don't.", SlateSections.jsx):
   - Wide single-line centered headline.
   - Central **Acme HQ** card with painterly emerald/teal/coral-orange cover banner, clickable team tabs (★ GTM, ✎ EPD, ◉ CX), filter icon, "Aa Tasks" table header, 5 task rows with tinted status tags, and a soft bottom dissolve fade into pure white.
   - Curved dotted SVG connectors linking 6 **clickable orbiting AI/tool badges** (gradient star, terracotta burst, core knot, peeking blue "box" tucked behind card edge, obsidian "HEX", blue "A" arc). Clicking any badge updates the overlapping **Ops Agent** monospace bubble with a blue source chip.
   - Overlapping warm-stone human comment bubble + white monospace Ops Agent bubble updating live per active tab.
   - Circular bottom-right **❚❚ / ▶** button to pause/resume floating badge animations.
5. Overlapping Colorful Teamspace Deck (SlateShowcaseDeck.jsx):
   - Header: "The smartest teams already work this way." + black pill "How they work".
   - 6 overlapping fanned cards (margin-left: -26px) with distinct rich textured CSS backgrounds: Kestrel AI (starry cosmos), Studio 24 (speckled terracotta), Prism Grid (violet/magenta pixel mosaic), Olive Ops (lime/olive radial), Cloud Docs (misty slate), Pressroom (bronze/ochre).
   - Each card holds a realistic white mini-sidebar (window dots, toggle/inbox icons, "Search or ask", active "⌂ Home" pill + filter glyphs, Favorites, tinted circular Agents badges, Teamspaces).
   - Clicking any card brings it forward and updates the active readout chip beside working ← / → smooth scroll arrows.
6. Block Playground (warm stone #F7F6F3 band): switchable tabs (Docs, Wiki, Projects, AI Agent) updating a white card with slash-command/status preview lines.
7. Pricing: Monthly / Annual (−20%) toggle across Free ($0), highlighted Business ($15 / $12), and Enterprise (Custom).
8. Multi-Column Notion-Style Footer: monochrome "S" logo + short tagline alongside 4 link columns (Product, Solutions, Resources, Company).

RESPONSIVENESS:
- Use @container (max-width: 860px) and (max-width: 820px): simplify navbar, stack hero dual windows and collapse sidebar horizontally, hide orbiting badges & bubbles on narrow screens, stack playground/pricing, reflow footer to 2 columns.
```
