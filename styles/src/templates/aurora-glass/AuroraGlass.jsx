import { AuroraDashboard } from './AuroraDashboard.jsx'
import { AuroraSections } from './sections/AuroraSections.jsx'
import {
  ArrowRightLightIcon,
  BookBrainIcon,
  CalendarSparkIcon,
  ChartTrendIcon,
  NodesFlowIcon,
  SparkIcon,
} from './AuroraIcons.jsx'
import './styles/aurora-glass.css'

const CAPABILITIES = [
  {
    title: 'AI Tutor',
    text: 'Clear explanations, worked hints, and adaptive practice quizzes.',
    Icon: BookBrainIcon,
  },
  {
    title: 'Smart Planner',
    text: 'Balances study blocks, team calls, and upcoming deadlines automatically.',
    Icon: CalendarSparkIcon,
  },
  {
    title: 'Multi-Agent Flows',
    text: 'Coordinate specialized assistants from research through final review.',
    Icon: NodesFlowIcon,
  },
  {
    title: 'Live Insights',
    text: 'Soft, scannable progress metrics that celebrate steady momentum.',
    Icon: ChartTrendIcon,
  },
]

const STATS = [
  { value: '12+', label: 'Built-in agents' },
  { value: '48k', label: 'Active learners' },
  { value: '99.9%', label: 'Workspace uptime' },
]

export function AuroraGlass() {
  return (
    <div className="aur-page">
      <div className="aur-hero-zone">
        <div className="aur-orb aur-orb-1" aria-hidden="true" />
        <div className="aur-orb aur-orb-2" aria-hidden="true" />
        <div className="aur-orb aur-orb-3" aria-hidden="true" />
        <div className="aur-guide-grid" aria-hidden="true" />

        <header className="aur-nav">
          <div className="aur-brand">
            <span className="aur-brand-badge" aria-hidden="true">
              <SparkIcon size={15} />
            </span>
            <span>Luma</span>
          </div>

          <nav className="aur-links" aria-label="Luma navigation">
            <span>Workspace</span>
            <span>Agents</span>
            <span>Solutions</span>
            <span>Pricing</span>
          </nav>

          <div className="aur-nav-actions">
            <button type="button" className="aur-btn-glass">Sign in</button>
            <button type="button" className="aur-btn-primary">Get Started</button>
          </div>
        </header>

        <section className="aur-hero">
          <div>
            <div className="aur-pill">
              <span className="aur-pill-dot" aria-hidden="true" />
              <span>Multi-Agent Learning Suite</span>
            </div>

            <h1 className="aur-title">
              AI Workspace for
              <br />
              <span className="aur-highlight-box">
                <span className="aur-highlight-text">Smarter Learning</span>
              </span>
            </h1>

            <p className="aur-lead">
              Luma unites tutoring, planning, and analytics inside translucent frosted panels built to keep students and modern SaaS teams focused.
            </p>

            <div className="aur-cta-row">
              <button type="button" className="aur-btn-primary">
                <span>Launch Workspace</span>
                <ArrowRightLightIcon size={14} />
              </button>
              <button type="button" className="aur-btn-glass">
                Watch Overview
              </button>
            </div>

            <div className="aur-mini-stats" aria-label="Platform highlights">
              {STATS.map((stat) => (
                <div className="aur-mini-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <AuroraDashboard />
        </section>

        <section className="aur-cap-wrap" aria-label="Core capabilities">
          <div className="aur-cap-grid">
            {CAPABILITIES.map(({ title, text, Icon }) => (
              <article className="aur-cap-card" key={title}>
                <span className="aur-cap-icon">
                  <Icon size={19} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <AuroraSections />

      <footer className="aur-foot">
        <div className="aur-foot-inner">
          <span>Luma Workspace · Aurora Glass</span>
          <span>Pearl · Lavender · Violet · Ice Blue</span>
        </div>
      </footer>
    </div>
  )
}
