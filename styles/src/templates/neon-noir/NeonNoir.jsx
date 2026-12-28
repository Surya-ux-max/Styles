import { HalftoneRing } from './HalftoneRing.jsx'
import { NeonTerminal } from './NeonTerminal.jsx'
import {
  ArrowRightIcon,
  NoctisMarkIcon,
  OrbitIcon,
  PulseIcon,
  ShieldIcon,
  SparkleIcon,
} from './NeonIcons.jsx'
import { NeonSections } from './sections/NeonSections.jsx'
import './styles/neon-noir.css'

const FEATURES = [
  {
    title: 'Edge Orchestration',
    text: 'Route live traffic through low-latency violet clusters with zero cold-start lag.',
    Icon: OrbitIcon,
  },
  {
    title: 'Realtime Telemetry',
    text: 'Stream structured traces, latency percentiles, and anomaly alerts directly to CLI.',
    Icon: PulseIcon,
  },
  {
    title: 'Hardened Isolation',
    text: 'Sandboxed runtime containers with automated TLS rotation and secret scoping.',
    Icon: ShieldIcon,
  },
  {
    title: 'Instant Previews',
    text: 'Every pull request spins up a live encrypted endpoint in under two seconds.',
    Icon: SparkleIcon,
  },
]

const TRUST = ['Kestrel', 'Monolith', 'Verve Labs', 'Hyperion']

export function NeonNoir() {
  return (
    <div className="nnr-page">
      <div className="nnr-ambient">
        <div className="nnr-ring-layer">
          <HalftoneRing />
        </div>

        <header className="nnr-nav">
          <div className="nnr-brand">
            <NoctisMarkIcon size={22} />
            <span>Noctis</span>
          </div>

          <nav className="nnr-links" aria-label="Noctis navigation">
            <span>Runtime</span>
            <span>Observability</span>
            <span>Pricing</span>
            <span>Docs</span>
          </nav>

          <div className="nnr-nav-actions">
            <button type="button" className="nnr-btn-ghost">Sign in</button>
            <button type="button" className="nnr-btn-glow">Launch App</button>
          </div>
        </header>

        <section className="nnr-hero">
          <div>
            <div className="nnr-eyebrow">
              <span className="nnr-eyebrow-dot" aria-hidden="true" />
              <span>NOCTIS v3.1 · AMBIENT EDGE</span>
            </div>

            <h1 className="nnr-title">
              Ship Faster Inside
              <br />
              <span className="nnr-gradient-text">Living Infrastructure</span>
            </h1>

            <p className="nnr-lead">
              A dark-first deployment runtime crafted for teams who demand crisp telemetry, instant rollbacks, and effortless scale.
            </p>

            <div className="nnr-cta-row">
              <button type="button" className="nnr-btn-glow">
                <span>Start Building</span>
                <ArrowRightIcon size={14} />
              </button>
              <button type="button" className="nnr-btn-ghost">
                Explore API
              </button>
            </div>

            <div className="nnr-trust">
              <span className="nnr-trust-label">Running production workloads for</span>
              <div className="nnr-trust-row">
                {TRUST.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </div>
          </div>

          <NeonTerminal />
        </section>

        <section className="nnr-cards-section" aria-label="Platform capabilities">
          <div className="nnr-cards">
            {FEATURES.map(({ title, text, Icon }) => (
              <article className="nnr-card" key={title}>
                <span className="nnr-card-icon">
                  <Icon size={18} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <NeonSections />

      <footer className="nnr-foot">
        <div className="nnr-foot-inner">
          <span>Noctis Systems · Neon Noir</span>
          <span>Obsidian · Deep Violet · Electric Purple</span>
        </div>
      </footer>
    </div>
  )
}
