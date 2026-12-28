# 03 — Editorial Live

- **ID:** `editorial-live`
- **Folder:** `src/templates/editorial/`
- **CSS Prefix:** `.edl-*` / `--edl-*`
- **Palette:** `#F6F2EC` · `#E2D8C9` · `#C59A72` · `#1C1917`
- **Typography:** `Instrument Serif` + `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Editorial Live** (brand: "Vellum") — a warm, architectural spatial journal blending serif editorial typography, crosshair catalog markings, and a live pointer-parallax travertine & cast-glass hero sculpture.

FOLDER STRUCTURE:
- src/templates/editorial/
  - index.js (export EditorialLive, editorialMeta)
  - meta.js
  - EditorialLive.jsx
  - EditorialIcons.jsx (dual-circle Vellum aperture mark + crisp 1.5px icons)
  - assets/hero-sculpture.jpg (16:9 warm ivory still life of translucent champagne-amber cast-glass ribbon intertwining with a carved pale travertine stone arch on the right two-thirds; clean empty ivory left third; zero text)
  - sections/EditorialSections.jsx
  - styles/tokens.css (standalone --edl-* tokens on .edl-page)
  - styles/editorial.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --edl-bg: #f6f2ec
- --edl-bg-soft: #efe9df
- --edl-surface: rgba(255, 253, 250, 0.8)
- --edl-ink: #1c1917
- --edl-muted: #655d55
- --edl-subtle: #8c8277
- --edl-line: rgba(28, 25, 23, 0.12)
- --edl-line-strong: rgba(28, 25, 23, 0.24)
- --edl-amber: #b3855c
- --edl-amber-soft: #f2e8dc
- --edl-font-serif: 'Instrument Serif', Georgia, serif
- --edl-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- --edl-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --edl-radius-card: 14px

ARCHITECTURAL & LIVE DETAILS:
- Four delicate "+" registration crosshairs positioned at the outer frame corners.
- Vertical monospace margin coordinates ("35.6762° N · 139.6503° E" left, "VELLUM — SPATIAL JOURNAL" right).
- Hero sculpture image gently reacts to pointer movement with smooth parallax translation (-16px / -12px), layered beneath a soft left-to-right warm ivory wash for effortless serif legibility plus a subtly breathing radial ambient sheen.

LAYOUT & SECTIONS:
1. Header: dual-circle aperture emblem + uppercase "VELLUM" (left), links (Editions, Materials, Archive, Audio), "Sign in" + solid charcoal pill CTA "Read Issue ↗".
2. Asymmetric Hero Stage:
   - Left: amber-bordered pill ("Edition 18 · Living Monograph"), Instrument Serif headline mixing roman & italic ("A Quiet Journal / for Form & *Material*"), subtitle, dual pill CTAs ("Explore Edition ↗" + "Studio Film (3 min)"), 4-column stat strip (18 Issues, 42k Readers, 64 Studies, 04 Editions).
   - Right: frosted architectural catalog tag ("[CATALOG VL-2026]" listing Cast Amber Glass, Honed Travertine, Cotton Rag Paper, Natural Daylight).
3. Interactive 4-Card Collection Deck + Live Dispatch Strip: clicking any card (Field Essays, Material Index, Living Guides, Studio Audio) highlights its border amber and dynamically updates the live dispatch panel directly below with edition code, excerpt, and tag.
4. Material Specimen Bar: 4 color swatches (Warm Ivory, Honed Travertine, Cast Amber, Carbon Ink) + "Section A-1 · Scale 1:20".
5. Featured Monograph Spread (EditorialSections.jsx): 2-column reading preview with serif drop cap and italic amber-bordered pull quote.
6. Seasonal Archive Timeline: 4 hover-highlighted hairline rows (NO. 18 Stone & Filtered Daylight down to NO. 15 Paper That Remembers).
7. Collaborating Studios: 4 soft ivory cards (Kyoto, Lisbon, Zurich, Copenhagen).
8. Quarterly Subscription Strip: rounded email input + dark pill button with live confirmation banner.
9. Minimal Uppercase Footer ("Vellum Press · Editorial Live" / "Serif Display · Cast Glass · Interactive Dispatch").

RESPONSIVENESS:
- Use @container (max-width: 760px) and (max-width: 460px): hide margin coordinates & catalog tag, soften wash vertically for mobile legibility, reflow cards 2×2 then single column, stack spread/archive/subscription cleanly.
```
