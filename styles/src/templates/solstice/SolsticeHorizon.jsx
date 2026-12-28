import { useState } from 'react'
import { SolsticeBackdrop, SolsticeHorizonFloor } from './SolsticeBackdrop.jsx'
import { SolsticeSections } from './sections/SolsticeSections.jsx'
import {
  AtBadgeIcon,
  HelpBadgeIcon,
  HomeBadgeIcon,
  PhoneBadgeIcon,
} from './SolsticeIcons.jsx'
import './styles/solstice.css'

const MINI_FEATURES = [
  {
    title: 'Orbital Core',
    text: 'Low-latency deployment hubs built for distributed systems.',
    Icon: HomeBadgeIcon,
  },
  {
    title: 'Direct Dispatch',
    text: 'Encrypted incident routing straight to on-call engineers.',
    Icon: AtBadgeIcon,
  },
  {
    title: 'Mobile Console',
    text: 'Inspect live telemetry and trigger rollbacks from anywhere.',
    Icon: PhoneBadgeIcon,
  },
  {
    title: 'Guided Specs',
    text: 'Inline runbooks and architecture notes inside every deploy.',
    Icon: HelpBadgeIcon,
  },
]

export function SolsticeHorizon() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: nx * -10, y: ny * -6 })
  }

  return (
    <div className="sol-page">
      <div
        className="sol-hero-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      >
        <SolsticeBackdrop />

        <header className="sol-nav">
          <div className="sol-brand">
            <span className="sol-brand-sun" aria-hidden="true" />
            <span>Solstice</span>
          </div>

          <nav className="sol-links" aria-label="Solstice navigation">
            <span>Home</span>
            <span>About</span>
            <span>Products</span>
            <span>Gallery</span>
            <span>Contact</span>
            <span>Login</span>
          </nav>
        </header>

        <section className="sol-hero">
          <div className="sol-hero-left">
            <h1 className="sol-title">
              Beyond First
              <br />
              Horizon
            </h1>

            <p className="sol-lead">
              Cinematic engineering interfaces shaped by deep midnight skies and warm dawn light.
            </p>

            <button type="button" className="sol-pill-amber">
              More
            </button>

            <div className="sol-mini-grid">
              {MINI_FEATURES.map(({ title, text, Icon }) => (
                <div className="sol-mini-item" key={title}>
                  <span className="sol-mini-badge" aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <div className="sol-mini-copy">
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="sol-btn-started">
              Get Started
            </button>
          </div>

          <div className="sol-planet-col">
            <div
              className="sol-planet-orb"
              style={{
                transform: `translate(${offset.x * 0.6}px, ${offset.y * 0.6}px)`,
              }}
            >
              <h2 className="sol-planet-kicker">Solstice Eclipse</h2>
              <p className="sol-planet-body">
                Built along the edge of darkness and burnt-orange sunrise. Pair quiet typographic contrast with story-driven transitions, outlined telemetry cards, and live developer command output.
              </p>
            </div>
          </div>
        </section>

        <SolsticeHorizonFloor offset={offset} />
      </div>

      <SolsticeSections />

      <footer className="sol-foot">
        <div className="sol-foot-inner">
          <span>Solstice Horizon · Midnight Sunrise Theme</span>
          <span>Midnight Black · Burnt Orange · Warm Ivory</span>
        </div>
      </footer>
    </div>
  )
}
