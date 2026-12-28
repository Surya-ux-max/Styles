# 05 — Aurora Glass

- **ID:** `aurora-glass`
- **Folder:** `src/templates/aurora-glass/`
- **CSS Prefix:** `.aur-*` / `--aur-*`
- **Palette:** `#F8F7FC` · `#C4B5FD` · `#7C3AED` · `#BAE6FD`
- **Typography:** `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`

## Exact Prompt

```text
Build a self-contained React + CSS template called **Aurora Glass** (brand: "Luma") — a luminous pearl-white, lavender, violet, and ice-blue frosted glass theme designed for AI learning platforms, multi-agent apps, modern SaaS dashboards, edtech, and productivity tools.

FOLDER STRUCTURE:
- src/templates/aurora-glass/
  - index.js (export AuroraGlass, AuroraDashboard, auroraGlassMeta)
  - meta.js
  - AuroraGlass.jsx
  - AuroraDashboard.jsx (interactive frosted-glass control deck with Tutor / Planner / Reviewer tabs)
  - AuroraIcons.jsx (spark badge + thin-stroke UI/card icons)
  - sections/AuroraSections.jsx
  - styles/tokens.css (standalone --aur-* tokens on .aur-page)
  - styles/aurora-glass.css (@import './tokens.css'; @import './sections.css';)
  - styles/sections.css

DESIGN TOKENS (styles/tokens.css):
- --aur-bg: #f8f7fc
- --aur-bg-soft: #f0edfb
- --aur-glass: rgba(255, 255, 255, 0.72)
- --aur-glass-strong: rgba(255, 255, 255, 0.88)
- --aur-ink: #17142b
- --aur-muted: #5a5578
- --aur-dim: #7f799e
- --aur-lavender: #c4b5fd
- --aur-violet: #7c3aed
- --aur-violet-soft: #ede9fe
- --aur-ice: #bae6fd
- --aur-ice-soft: #e0f2fe
- --aur-border: rgba(124, 58, 237, 0.14)
- --aur-border-light: rgba(255, 255, 255, 0.85)
- --aur-shadow-soft: 0 18px 44px -20px rgba(76, 48, 140, 0.22), 0 4px 12px -4px rgba(76, 48, 140, 0.08)
- --aur-glow-btn: 0 12px 28px -8px rgba(124, 58, 237, 0.55)
- --aur-font-sans: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif
- --aur-font-mono: 'JetBrains Mono', ui-monospace, Consolas, monospace
- --aur-radius-card: 18px
- --aur-radius-pill: 999px

SIGNATURE VISUAL DETAILS:
- Soft diagonal periwinkle-lavender outer mat wrapping an inner rounded (28px) pearl-white stage with a bright white halo spotlight behind the nav, diagonal soft sunlight shafts, and delicate side architectural frame lines.
- Centered bold geometric headline with a frosted selection bounding box and 4 tiny square corner anchor handles framing the violet-to-pink gradient phrase ("Learning Workflows").
- Deep midnight-indigo glowing primary CTAs (#1A1B42 → #0E1029) paired with violet-bordered frosted secondary buttons.
- Orbit arena below the hero CTAs featuring a 3D concentric iridescent AI Core Orb (violet/pink/ice-blue conic ring around a dark core with glowing 4-point spark) connected via thin luminous beam lines to 4 clickable, subtly tilted frosted notification cards.

LAYOUT & SECTIONS:
1. Top Nav inside rounded stage: violet-to-blue gradient spark badge + "Luma" (left), centered links (Home, Agents, Pricing, Campus, Contact), midnight-indigo "Get Started" CTA (right).
2. Centered Hero + Selection-Box Headline + Pill Badge ("New: Multi-agent workspace v2 is live") + dual CTAs ("Get Started Free →", "Watch Demo").
3. Orbit Arena: central glowing AI Core Orb + 4 angled clickable frosted notification cards ("14 lecture notes digested", "Study session rescheduled", "Weekly learning report", "9 tasks queued today").
4. Split Interactive Dashboard Band: left copy + 3 stats (12+ Built-in agents, 48k Active learners, 99.9% uptime) paired with the floating AuroraDashboard on the right featuring clickable Tutor / Planner / Reviewer tabs, dynamic metrics, gradient progress bar, floating orb, and satellite status chip.
5. 4-Column Frosted Capability Cards: AI Tutor, Smart Planner, Multi-Agent Flows, Live Insights.
6. Interactive Views Showcase (AuroraSections.jsx): Study Studio / Agent Hub / Progress Map tabs switching a frosted split card preview.
7. Best Suited For: 5-card frosted grid (AI learning platforms, Multi-agent applications, Modern SaaS dashboards, Education technology, Productivity applications).
8. Pricing Plans: Monthly / Annual (−25%) toggle across Starter ($0), highlighted Pro Workspace ($24 / $18), and Campus ($85 / $68).
9. Frosted Glass FAQ Accordion + soft lavender footer.

RESPONSIVENESS:
- Use @container (max-width: 900px) and (max-width: 480px): hide nav links/beams/frame lines, stack orbiting cards cleanly beneath the smaller core orb, collapse split dashboard/showcase/plans, reflow use-case grid 5 → 2 → 1 columns.
```
