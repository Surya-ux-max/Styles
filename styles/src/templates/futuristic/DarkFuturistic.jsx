import { ParticleWave } from './ParticleWave.jsx'
import {
  ArrowUpRightIcon,
  BoltIcon,
  BrandNodesIcon,
  CpuIcon,
  LayersIcon,
  TerminalIcon,
} from './FuturisticIcons.jsx'
import { FuturisticSections } from './sections/FuturisticSections.jsx'
import './styles/futuristic.css'

const CAPABILITIES = [
  {
    title: 'Precision Synthesis',
    text: 'Context-aware output calibrated to system constraints.',
    Icon: TerminalIcon,
  },
  {
    title: 'Core Foundations',
    text: 'Structured workflows from first prototype to scale.',
    Icon: LayersIcon,
  },
  {
    title: 'Modular Agents',
    text: 'Dedicated pipelines for review, testing, and layout.',
    Icon: CpuIcon,
  },
  {
    title: 'Rapid Execution',
    text: 'Ship production builds with lower latency and drift.',
    Icon: BoltIcon,
  },
]

const METRICS = [
  { value: '14ms', label: 'Median inference hop' },
  { value: '99.98%', label: 'Cluster availability' },
  { value: '240k+', label: 'Active workspaces' },
]

export function DarkFuturistic() {
  return (
    <div className="fut-page">
      <div className="fut-stage">
        <div className="fut-eclipse" aria-hidden="true">
          <div className="fut-eclipse-noise" />
        </div>

        <header className="fut-nav">
          <div className="fut-brand">
            <BrandNodesIcon size={22} />
            <span>Aether</span>
          </div>

          <nav className="fut-links" aria-label="Aether navigation">
            <span>Platform</span>
            <span>Engine</span>
            <span>Research</span>
            <span>Developers</span>
            <span>Pricing</span>
          </nav>

          <div className="fut-nav-actions">
            <button type="button" className="fut-login">Log in</button>
            <button type="button" className="fut-btn-white">
              <span>Get Started</span>
              <ArrowUpRightIcon size={13} />
            </button>
          </div>
        </header>

        <section className="fut-hero">
          <span className="fut-corner fut-corner-tl" aria-hidden="true" />
          <span className="fut-corner fut-corner-tr" aria-hidden="true" />
          <span className="fut-corner fut-corner-bl" aria-hidden="true" />
          <span className="fut-corner fut-corner-br" aria-hidden="true" />

          <div className="fut-badge">
            <span className="fut-badge-dot" aria-hidden="true" />
            <span>CORE ENGINE v2.4</span>
          </div>

          <h1 className="fut-title">
            Precision Intelligence
            <br />
            for Modern Systems
          </h1>

          <p className="fut-subtitle">
            An atmospheric runtime for designing, testing, and shipping resilient software inside one calm workspace.
          </p>

          <div className="fut-cta-row">
            <button type="button" className="fut-btn-white">
              <span>Launch Aether</span>
              <ArrowUpRightIcon size={14} />
            </button>
            <button type="button" className="fut-btn-outline">
              Read Specification
            </button>
          </div>
        </section>

        <section className="fut-cards-wrap" aria-label="Core capabilities">
          <div className="fut-cards">
            {CAPABILITIES.map(({ title, text, Icon }) => (
              <article className="fut-card" key={title}>
                <span className="fut-card-icon">
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="fut-wave-band">
          <ParticleWave />
        </div>
      </div>

      <section className="fut-metrics" aria-label="System metrics">
        <div className="fut-metrics-inner">
          {METRICS.map((metric) => (
            <div className="fut-metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <FuturisticSections />

      <footer className="fut-foot">
        <div className="fut-foot-inner">
          <span>Aether Systems · Dark Futuristic</span>
          <span>Obsidian Canvas · Rim Lighting · Dot Matrix</span>
        </div>
      </footer>
    </div>
  )
}
