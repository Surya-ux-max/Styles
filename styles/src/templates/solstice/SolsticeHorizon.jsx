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

const PLANET_SLIDES = [
  {
    num: '01',
    tag: 'Eclipse Brief · Act I',
    title: 'Solstice Eclipse',
    body: 'Built along the edge of midnight black and burnt-orange sunrise. Pair quiet typographic contrast with story-driven transitions and outlined telemetry cards.',
  },
  {
    num: '02',
    tag: 'Orbital Core · Act II',
    title: 'Calm Execution',
    body: 'Replace harsh glare with measured amber hierarchy. Every release milestone aligns cleanly alongside live executable terminal logs.',
  },
  {
    num: '03',
    tag: 'First Dawn · Act III',
    title: 'Ready for Scale',
    body: 'Seamless perspective grids, multi-layer parallax peaks, and zero-noise status views that transition gracefully across every screen size.',
  },
]

export function SolsticeHorizon() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [slideIndex, setSlideIndex] = useState(0)

  const slide = PLANET_SLIDES[slideIndex]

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
            <span>Story</span>
            <span>Engine</span>
            <span>Telemetry</span>
            <span>Gallery</span>
            <span>Contact</span>
          </nav>

          <button type="button" className="sol-nav-btn">
            Launch
          </button>
        </header>

        <section className="sol-hero">
          <div className="sol-hero-left">
            <span className="sol-kicker">
              <span className="sol-kicker-line" aria-hidden="true" />
              <span>Chapter I · Horizon</span>
            </span>

            <h1 className="sol-title">
              Beyond First
              <br />
              <strong>Horizon</strong>
            </h1>

            <p className="sol-lead">
              Cinematic engineering interfaces shaped by deep midnight skies, layered mountain horizons, and warm sunrise light.
            </p>

            <div className="sol-cta-pair">
              <button type="button" className="sol-btn-primary">
                Get Started
              </button>
              <button type="button" className="sol-btn-ghost">
                Explore Story
              </button>
            </div>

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
          </div>

          <div className="sol-planet-col">
            <div className="sol-planet-orbit" aria-hidden="true" />
            <div
              className="sol-planet-orb"
              style={{
                transform: `translate(${offset.x * 0.65}px, ${offset.y * 0.65}px)`,
              }}
            >
              <span className="sol-planet-tag">{slide.tag}</span>
              <h2 className="sol-planet-kicker">{slide.title}</h2>
              <p className="sol-planet-body">{slide.body}</p>

              <div className="sol-planet-dots" role="tablist" aria-label="Eclipse story slides">
                {PLANET_SLIDES.map((item, idx) => (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    className={`sol-planet-dot ${idx === slideIndex ? 'is-active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                  >
                    {item.num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <span className="sol-scroll-cue" aria-hidden="true">↓ Scroll to explore</span>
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
