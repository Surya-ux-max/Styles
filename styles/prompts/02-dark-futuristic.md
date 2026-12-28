# 02 — Dark Futuristic

- **ID:** `dark-futuristic`
- **Folder:** `src/templates/futuristic/`
- **CSS Prefix:** `.fut-*` / `--fut-*`
- **Palette:** `#03040A` · `#0B0E18` · `#F7F8FC` · `#CFD9FF`
- **Typography:** `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Dark Futuristic** (brand: "Aether") featuring high-contrast orbital lighting, a luminous eclipse horizon, translucent dark-glass cards, and an animated dot-matrix wave floor.

FOLDER STRUCTURE:
- src/templates/futuristic/
  - index.js (export DarkFuturistic, ParticleWave, futuristicMeta)
  - meta.js
  - DarkFuturistic.jsx
  - ParticleWave.jsx (high-DPI HTML <canvas> 3D-perspective wave)
  - FuturisticIcons.jsx (thin-stroke 1.6px SVG icons + node cluster brand mark)
  - sections/FuturisticSections.jsx
  - styles/tokens.css (standalone --fut-* tokens on .fut-page)
  - styles/futuristic.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --fut-bg: #03040a
- --fut-bg-deep: #010206
- --fut-card: rgba(11, 14, 24, 0.72)
- --fut-card-hover: rgba(18, 23, 38, 0.84)
- --fut-ink: #f7f8fc
- --fut-muted: #98a0b3
- --fut-dim: #656e85
- --fut-border: rgba(255, 255, 255, 0.13)
- --fut-border-strong: rgba(255, 255, 255, 0.28)
- --fut-glow: #cfd9ff
- --fut-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- --fut-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --fut-radius-card: 14px
- --fut-radius-btn: 10px

VISUAL STYLE & EFFECTS:
- Calm obsidian void with monochrome silver-blue (#CFD9FF) rim lighting — NO rainbow neon.
- Huge circular luminous planetary eclipse arc rising behind the centered hero copy with bright white upper rim glow, subtle radial grain dot overlay (mix-blend-mode: screen), and bottom gradient mask fading into obsidian.
- Four crisp thin L-shaped optical reticle corner brackets framing the centered hero block.
- Live animated high-DPI <canvas> perspective dot-matrix wave undulating softly across the bottom of the hero stage, resizing smoothly via ResizeObserver.

LAYOUT & SECTIONS:
1. Minimal Floating Nav: 4-dot geometric node mark + "Aether" (left), links (Platform, Engine, Research, Developers, Pricing), "Log in" + crisp solid white CTA "Get Started ↗" (right).
2. Centered Eclipse Hero: glowing pill badge ("CORE ENGINE v2.4"), two-line headline ("Precision Intelligence / for Modern Systems"), concise subtitle, dual CTAs ("Launch Aether ↗" solid white + "Read Specification" dark glass outline).
3. 4-Column Glass Capability Cards: Precision Synthesis, Core Foundations, Modular Agents, Rapid Execution with thin-stroke white icons and subtle hover elevation.
4. Animated ParticleWave Floor right below the cards fading into deep #010206.
5. Metrics Strip: 3-column left-bordered stats (14ms Median inference hop, 99.98% Cluster availability, 240k+ Active workspaces).
6. Architecture Pipeline (FuturisticSections.jsx): 3 deterministic execution stages (Phase 01 Ingest & Index, Phase 02 Reason & Compose, Phase 03 Verify & Deploy).
7. Interactive Regional Telemetry Benchmark: pill switcher tabs (Latency / Throughput / Memory) animating sleek silver-white horizontal gradient progress bars across Frankfurt, Virginia, Tokyo, and Singapore.
8. Access Tiers: 3 dark glass plans (Sandbox $0, glowing highlighted Cluster $89, Dedicated Custom).
9. Expandable Specifications FAQ Accordion: 3 technical questions with + / − toggle.
10. Minimal Uppercase Monospace Footer ("Aether Systems · Dark Futuristic" / "Obsidian Canvas · Rim Lighting · Dot Matrix").

RESPONSIVENESS:
- Use @container (max-width: 720px) and (max-width: 440px): hide nav links/login, widen eclipse arc to 135%, reflow cards to 2 columns then 1, stack pipeline/tiers/metrics cleanly.
```
