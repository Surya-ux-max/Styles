# 06 — Solstice Horizon

- **ID:** `solstice-cinema`
- **Folder:** `src/templates/solstice/`
- **CSS Prefix:** `.sol-*` / `--sol-*`
- **Palette:** `#070606` · `#D96B27` · `#F5A453` · `#F6EFE4`
- **Typography:** `Inter (300/600)` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Solstice Horizon** — a cinematic technology meets developer aesthetics theme featuring midnight black, burnt orange, and warm ivory, twinkling starry skies, an eclipsed planet with interactive story slides inside it, parallax mountain horizons, a fading golden-amber perspective grid floor, and smooth scroll-reveal storytelling sections.

FOLDER STRUCTURE:
- src/templates/solstice/
  - index.js (export SolsticeHorizon, SolsticeTerminal, solsticeMeta)
  - meta.js
  - SolsticeHorizon.jsx
  - SolsticeBackdrop.jsx (export SolsticeBackdrop sky SVG + SolsticeHorizonFloor foreground mountain & grid overlay SVG)
  - SolsticeTerminal.jsx (animated chapter-synced typing terminal with Replay button)
  - SolsticeIcons.jsx (Home, At, Phone, Help circular badge icons)
  - sections/SolsticeSections.jsx (includes RevealBlock IntersectionObserver transitions)
  - styles/tokens.css (standalone --sol-* tokens on .sol-page)
  - styles/solstice.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --sol-bg: #070606
- --sol-bg-deep: #040303
- --sol-surface: rgba(16, 11, 8, 0.56)
- --sol-surface-solid: #0f0a07
- --sol-ivory: #f6efe4
- --sol-ivory-muted: rgba(246, 239, 228, 0.68)
- --sol-ivory-dim: rgba(246, 239, 228, 0.44)
- --sol-orange: #d96b27
- --sol-amber: #f5a453
- --sol-ember: #8c3a11
- --sol-border: rgba(246, 239, 228, 0.16)
- --sol-border-orange: rgba(217, 107, 39, 0.5)
- --sol-glow: 0 0 44px -10px rgba(217, 107, 39, 0.45)
- --sol-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- --sol-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --sol-radius: 8px
- --sol-radius-card: 12px

CINEMATIC HERO COMPOSITION:
- Background SVG layer (z-index 0): deep midnight black-to-burnt-orange gradient sky with softly twinkling stars, warm amber 4-point cross-flare stars, and subtle left-side dawn mist.
- Split Hero (z-index 4):
  - Top bar: glowing radial amber sun circle + wide-tracked uppercase "SOLSTICE" (left), uppercase monospace links (Story, Engine, Telemetry, Gallery, Contact), outlined pill "Launch" button (right).
  - Left column: amber kicker ("Chapter I · Horizon"), lightweight Inter 300/600 headline ("Beyond First / **Horizon**"), subtitle, burnt-orange glowing pill "Get Started" + dark ghost "Explore Story", and a 2×2 grid of subtle ring-outlined amber icon chips (Orbital Core, Direct Dispatch, Mobile Console, Guided Specs).
  - Right column: giant shadowed eclipse planet orb with warm lower-left sunrise rim glow, tilted thin orbital ring behind it, pointer-parallax motion, and clickable 01 / 02 / 03 story slide tabs that cycle the headline and prose directly inside the eclipsed planet.
- Foreground Horizon Overlay SVG (z-index 5, pointer-events: none): two layered parallax jagged obsidian mountain silhouettes cleanly overlapping in front of the planet's lower edge, above a dark glossy perspective floor with fading golden-amber grid lines and a luminous center vanishing path melting smoothly into #070606.
- Centered subtle "↓ Scroll to explore" cue above the horizon.

SCROLL-REVEAL LOWER SECTIONS (SolsticeSections.jsx):
Every section uses IntersectionObserver fade-up transitions (.sol-reveal / .is-visible):
1. Developer Console: 3 interactive chapter tabs (I · Ignition, II · Eclipse, III · Sunrise) with an amber-bordered chapter summary note paired beside the floating animated SolsticeTerminal.
2. Core Architecture: 4 outlined cards with glowing top sunrise hairline on hover, circular symbol badges, and monospace spec footers (p95 < 29ms, AAA contrast, 3-act flow, SHA-256 lock).
3. Interactive Narrative Arc: 4-act clickable vertical timeline (Act I Dusk → Act IV Sunrise) with glowing amber active nodes paired with a burnt-orange spotlight card displaying each act's highlight metric.
4. Telemetry Envelope: toggle between Edge Regions (4 glowing sunrise-gradient horizontal latency bars) and Key Metrics (12ms, 99.99%, 0 cold starts, 380ms rollback).
5. Closing Eclipse Band: giant horizon ring + tilted orbital arc behind "Enter the next release window." and a unified pill email waitlist input with live confirmation.
6. Minimal Uppercase Footer ("Solstice Horizon · Midnight Sunrise Theme" / "Midnight Black · Burnt Orange · Warm Ivory").

RESPONSIVENESS:
- Use @container (max-width: 900px), (max-width: 520px), and (max-width: 480px): hide nav links & orbital ring, stack hero and terminal sections, reflow outlined cards & metrics 4 → 2 → 1, keep waitlist input full-width pill on narrow screens.
```
