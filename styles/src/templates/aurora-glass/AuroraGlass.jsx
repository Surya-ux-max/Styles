import { useState } from 'react'
import { AuroraDashboard } from './AuroraDashboard.jsx'
import { AuroraSections } from './sections/AuroraSections.jsx'
import {
  ArrowRightLightIcon,
  BookBrainIcon,
  CalendarSparkIcon,
  ChartTrendIcon,
  DownloadSmallIcon,
  FileReportIcon,
  MailDigestIcon,
  NodesFlowIcon,
  SparkIcon,
  UsersSyncIcon,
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
  const [selectedCard, setSelectedCard] = useState('digest')

  return (
    <div className="aur-page">
      <div className="aur-mat">
        <div className="aur-stage-shell">
          <div className="aur-sunshafts" aria-hidden="true" />
          <div className="aur-guide-grid" aria-hidden="true" />

          <header className="aur-nav">
            <div className="aur-brand">
              <span className="aur-brand-badge" aria-hidden="true">
                <SparkIcon size={15} />
              </span>
              <span>Luma</span>
            </div>

            <nav className="aur-links" aria-label="Luma navigation">
              <span>Home</span>
              <span>Agents</span>
              <span>Pricing</span>
              <span>Campus</span>
              <span>Contact</span>
            </nav>

            <button type="button" className="aur-btn-primary">
              Get Started
            </button>
          </header>

          <section className="aur-hero-center">
            <div className="aur-pill">
              <SparkIcon size={13} />
              <span>New: Multi-agent workspace v2 is live</span>
            </div>

            <h1 className="aur-title">
              AI Workspace for Smarter
              <br />
              <span className="aur-select-box">
                <span className="aur-handle aur-h-tl" aria-hidden="true" />
                <span className="aur-handle aur-h-tr" aria-hidden="true" />
                <span className="aur-handle aur-h-bl" aria-hidden="true" />
                <span className="aur-handle aur-h-br" aria-hidden="true" />
                <span className="aur-gradient-phrase">Learning Workflows</span>
              </span>
            </h1>

            <p className="aur-lead">
              Luma coordinates tutoring, scheduling, and analytics agents inside calm frosted panels built for education and modern SaaS teams.
            </p>

            <div className="aur-cta-row">
              <button type="button" className="aur-btn-primary">
                <span>Get Started Free</span>
                <ArrowRightLightIcon size={14} />
              </button>
              <button type="button" className="aur-btn-glass">
                Watch Demo
              </button>
            </div>
          </section>

          <div className="aur-orbit-arena">
            <span className="aur-beam aur-beam-tl" aria-hidden="true" />
            <span className="aur-beam aur-beam-bl" aria-hidden="true" />
            <span className="aur-beam aur-beam-tr" aria-hidden="true" />
            <span className="aur-beam aur-beam-br" aria-hidden="true" />

            <button
              type="button"
              className={`aur-orbit-card aur-oc-tl ${selectedCard === 'digest' ? 'is-selected' : ''}`}
              onClick={() => setSelectedCard('digest')}
            >
              <span className="aur-oc-icon is-mail" aria-hidden="true">
                <MailDigestIcon size={16} />
              </span>
              <span>
                <span className="aur-oc-title">14 lecture notes digested</span>
                <span className="aur-oc-sub">Open AI summary →</span>
              </span>
            </button>

            <button
              type="button"
              className={`aur-orbit-card aur-oc-bl ${selectedCard === 'schedule' ? 'is-selected' : ''}`}
              onClick={() => setSelectedCard('schedule')}
            >
              <span className="aur-oc-icon is-users" aria-hidden="true">
                <UsersSyncIcon size={16} />
              </span>
              <span>
                <span className="aur-oc-title">Study session rescheduled</span>
                <span className="aur-oc-sub">All participants notified</span>
              </span>
            </button>

            <div className="aur-core-wrap" aria-hidden="true">
              <div className="aur-core-inner">
                <SparkIcon size={34} />
              </div>
            </div>

            <button
              type="button"
              className={`aur-orbit-card aur-oc-tr ${selectedCard === 'report' ? 'is-selected' : ''}`}
              onClick={() => setSelectedCard('report')}
            >
              <div className="aur-oc-row">
                <span className="aur-oc-icon is-file" aria-hidden="true">
                  <FileReportIcon size={15} />
                </span>
                <span className="aur-oc-title">Weekly learning report</span>
              </div>
              <div className="aur-oc-row">
                <span className="aur-oc-sub">Download PDF Brief</span>
                <span className="aur-oc-dl" aria-hidden="true">
                  <DownloadSmallIcon size={13} />
                </span>
              </div>
            </button>

            <button
              type="button"
              className={`aur-orbit-card aur-oc-br ${selectedCard === 'tasks' ? 'is-selected' : ''}`}
              onClick={() => setSelectedCard('tasks')}
            >
              <span className="aur-oc-sub">Good morning, Maya</span>
              <span className="aur-oc-title">9 tasks queued today</span>
              <div className="aur-oc-bars" aria-hidden="true">
                <span />
                <span />
              </div>
            </button>
          </div>
        </div>
      </div>

      <section className="aur-workspace-band" aria-label="Floating dashboard preview">
        <div>
          <span className="aur-band-kicker">Interactive Control Deck</span>
          <h2 className="aur-band-title">One serene dashboard for every active agent.</h2>
          <p className="aur-band-copy">
            Switch between Tutor, Planner, and Reviewer views inside a translucent workspace engineered for focus without visual noise.
          </p>
          <div className="aur-mini-stats">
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
