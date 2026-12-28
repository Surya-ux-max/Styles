# 04 — Neon Noir

- **ID:** `neon-noir`
- **Folder:** `src/templates/neon-noir/`
- **CSS Prefix:** `.nnr-*` / `--nnr-*`
- **Palette:** `#05030A` · `#2E1065` · `#A855F7` · `#D946EF`
- **Typography:** `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Neon Noir** (brand: "Noctis") — an obsidian-violet developer runtime theme with selective gradient display type, an animated halftone pixel-dot luminous ring, a floating typing code terminal, and glowing dark-glass cards.

FOLDER STRUCTURE:
- src/templates/neon-noir/
  - index.js (export NeonNoir, NeonTerminal, HalftoneRing, neonNoirMeta)
  - meta.js
  - NeonNoir.jsx
  - NeonTerminal.jsx (animated character-by-character typing terminal with preset tabs & replay)
  - HalftoneRing.jsx (high-DPI HTML <canvas> rendering a swirling square pixel-dot violet/magenta ring)
  - NeonIcons.jsx (gradient ring Noctis glyph + thin-stroke icons)
  - sections/NeonSections.jsx
  - styles/tokens.css (standalone --nnr-* tokens on .nnr-page)
  - styles/neon-noir.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --nnr-bg: #05030a
- --nnr-bg-deep: #030207
- --nnr-surface: rgba(16, 10, 29, 0.72)
- --nnr-surface-hover: rgba(25, 16, 46, 0.86)
- --nnr-terminal: rgba(10, 7, 19, 0.9)
- --nnr-ink: #f5f3ff
- --nnr-muted: #a69cc2
- --nnr-dim: #73688f
- --nnr-violet-deep: #2e1065
- --nnr-violet: #7c3aed
- --nnr-purple: #a855f7
- --nnr-magenta: #d946ef
- --nnr-lavender: #d8b4fe
- --nnr-border: rgba(168, 85, 247, 0.22)
- --nnr-border-hover: rgba(216, 180, 254, 0.56)
- --nnr-glow: 0 0 36px rgba(168, 85, 247, 0.32)
- --nnr-glow-strong: 0 0 48px rgba(192, 132, 252, 0.44)
- --nnr-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- --nnr-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --nnr-radius-card: 16px
- --nnr-radius-pill: 999px

VISUAL EFFECTS & INTERACTIONS:
- Layered radial violet/magenta ambient background illumination over obsidian black (#05030A).
- Animated high-DPI <canvas> halftone ring combining a blurred conic violet/magenta crescent with a grid of square halftone pixels that pulse smoothly around the ring.
- Selective gradient text on headline phrase ("Living Infrastructure") using linear-gradient(110deg, #f5f3ff, #d8b4fe, #c084fc, #e879f9).
- Gently floating glass terminal with violet drop halo, glowing blinking magenta cursor, Run replay button, and 3 clickable preset command tabs ($ deploy, $ trace, $ scale) that type out and stream output lines.
- Glowing violet hover borders and radial inner sheen on every dark-glass card.

LAYOUT & SECTIONS:
1. Navigation: gradient Noctis emblem + "Noctis" (left), links (Runtime, Observability, Pricing, Docs), dark glass "Sign in" + glowing gradient pill "Launch App" (right).
2. Split Hero:
   - Left: glowing magenta-dot badge ("NOCTIS v3.1 · AMBIENT EDGE"), selective gradient headline ("Ship Faster Inside / Living Infrastructure"), subtitle, dual pill CTAs ("Start Building →" glowing + "Explore API" ghost), trust strip (Kestrel, Monolith, Verve Labs, Hyperion).
   - Right: floating interactive NeonTerminal.
3. 4-Column Dark Glass Capability Cards: Edge Orchestration, Realtime Telemetry, Hardened Isolation, Instant Previews.
4. Runtime Workflow (NeonSections.jsx): 3 glass cards (01 Build, 02 Encrypt, 03 Distribute) with inline CLI code badges.
5. Pricing Plans: interactive Monthly / Annual (−25%) glowing toggle across Starter ($0), featured violet-glow Pro ($39 / $29), and Scale ($149 / $119).
6. Network Status Board: 6-region operational grid (Dublin, Frankfurt, Virginia, Oregon, Tokyo, Singapore) with glowing purple status dots and ms readouts.
7. Developer FAQ Accordion: 3 violet-bordered expandable rows with subtle glow when active.
8. Minimal Uppercase Footer ("Noctis Systems · Neon Noir" / "Obsidian · Deep Violet · Electric Purple").

RESPONSIVENESS:
- Use @container (max-width: 820px) and (max-width: 480px): stack split hero, center halftone ring behind hero, hide nav links, reflow cards 2×2 then single column, stack workflow/plans/regions.
```
