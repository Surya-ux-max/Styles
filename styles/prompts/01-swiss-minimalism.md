# 01 — Swiss Minimalism

- **ID:** `swiss-minimalism`
- **Folder:** `src/templates/swiss/`
- **CSS Prefix:** `.sws-*` / `--sws-*`
- **Palette:** `#FFFFFF` · `#F5F5F3` · `#0A0A0A` · `#E10600`
- **Typography:** `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Swiss Minimalism** (brand: "Swiss System") inspired by the International Typographic Style.

FOLDER STRUCTURE:
- src/templates/swiss/
  - index.js (export SwissMinimalism and swissMeta)
  - meta.js
  - SwissMinimalism.jsx
  - sections/SwissSections.jsx
  - styles/tokens.css (standalone CSS variables scoped to .sws-page — do not rely on parent app variables)
  - styles/swiss.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --sws-bg: #ffffff
- --sws-surface: #f5f5f3
- --sws-ink: #0a0a0a
- --sws-muted: #525250
- --sws-line: #0a0a0a
- --sws-line-soft: #d6d6d2
- --sws-red: #e10600
- --sws-font-sans: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif
- --sws-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --sws-radius: 0px

STRICT VISUAL RULES:
- 0px border radius everywhere. Zero drop shadows. Zero gradients.
- Flush-left neo-grotesque typography with tight negative display tracking (-0.045em).
- Tabular uppercase monospace for index numbers, metadata, and specs.
- 12-column grid divided by crisp 1px solid hairline borders.
- Single signal-red accent (#E10600) used strictly for index numbers, square emblem, and interactive hover/active states.

LAYOUT & SECTIONS:
1. Top Bar: 12-column hairline grid bar with signal-red square emblem + "SWISS SYSTEM" (left), "INTERNATIONAL TYPOGRAPHIC STYLE" (center), "SHEET 01 / 01" (right).
2. Asymmetric Poster Hero (12-column split, 7 / 5 with 1px vertical divider):
   - Left: red kicker ("01 · DESIGN SYSTEM SPECIMEN"), giant stacked headline ("Grid. / Type. / Clarity."), concise paragraph.
   - Right (#F5F5F3 surface): 2×2 poster graphic grid with a solid red block, hairline empty cell labeled "12 / 01", oversized bold "Aa", and solid black cell labeled "RATIO / 1 : 1.618". Footer bar below showing "Base 8px · Radius 0px · #E10600".
3. 4-Column System Pillars: "01 Grid", "02 Type", "03 Contrast", "04 Space" divided by soft 1px vertical rules.
4. Typographic Scale Specimen: 4 horizontal hairline rows (T1 Display 72px/0.90, T2 Section 28px/1.15, T3 Body 15px/1.50, T4 Meta 11px/1.20) with sample copy, spec string, and role label.
5. Section "02 · Structural Matrix" (SwissSections.jsx, muted #F5F5F3 surface): visual 12-column blueprint grid with columns 01 and 08 filled red, plus 4-column spec row (12 Equal Tracks, 8px Modular, 1px Solid Rule, 0px Strict).
6. Section "03 · Selected Works": interactive expandable hairline archive of 4 projects (Kunsthalle Annual Catalog, Helvetia Transit Wayfinding, Archiv Monograph Platform, Modul Hardware Documentation). Clicking any row toggles its detail description and red-bordered Deliverables block (+ / − indicator).
7. Section "04 · Licensing": 3-column strict 1px-bordered table (Personal $0, featured inverted black Studio $48, Enterprise $190) with hover transition to red CTA.
8. Specimen Dispatch Block: flush-left heading + sharp 0px bordered inline email form with live confirmation message replacing the form on submit.
9. Minimal Footer: uppercase monospace ("Swiss Minimalism · Specimen 01" / "0px Radius · Hairline Grid · High Contrast").

RESPONSIVENESS:
- Use CSS @container (max-width: 720px) so the template reflows cleanly inside preview frames: stack hero vertically, 2×2 pillars, 6-column matrix, single-column plans and contact form, hide secondary columns in archive rows.
```
