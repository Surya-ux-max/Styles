import { useState } from 'react'
import { SlateShowcaseDeck } from '../SlateShowcaseDeck.jsx'

const HQ_DATA = {
  GTM: {
    humanName: 'Jordan',
    humanText: 'Check the partner press brief and confirm launch webinar slots for Tuesday.',
    agentText: 'Synced 3 campaign docs in GTM and attached final approved headlines.',
    tasks: [
      { name: 'Launch press brief', status: 'Done', tone: 'is-green' },
      { name: 'Partner deck updates', status: 'Merge', tone: 'is-amber' },
      { name: 'Customer webinar outline', status: 'Merge', tone: 'is-amber' },
      { name: 'Social teaser schedule', status: 'Queued', tone: 'is-gray' },
      { name: 'Press kit asset export', status: 'Queued', tone: 'is-gray' },
    ],
  },
  EPD: {
    humanName: 'Alexis',
    humanText: 'Take a look at bug reports and start on the ones relating to the homepage.',
    agentText: 'Updated 3 bugs in Slate to In Progress. Read Design Spec and started on 3 PRs…',
    tasks: [
      { name: 'Fix iOS bug', status: 'Done', tone: 'is-green' },
      { name: 'Design whiteboard UI', status: 'Merge', tone: 'is-amber' },
      { name: 'Refine block drag handles', status: 'Merge', tone: 'is-amber' },
      { name: 'Audit token contrast', status: 'Queued', tone: 'is-gray' },
      { name: 'Ship offline cache v2', status: 'Queued', tone: 'is-gray' },
    ],
  },
  CX: {
    humanName: 'Elena',
    humanText: 'Pull top recurring onboarding questions into the refreshed customer guide.',
    agentText: 'Clustered 42 tickets in CX and suggested 2 new help center callouts.',
    tasks: [
      { name: 'Refresh onboarding guide', status: 'Done', tone: 'is-green' },
      { name: 'Summarize Q4 feedback', status: 'Merge', tone: 'is-amber' },
      { name: 'Update SLA handbook', status: 'Merge', tone: 'is-amber' },
      { name: 'Archive legacy macros', status: 'Queued', tone: 'is-gray' },
      { name: 'Draft team FAQ page', status: 'Queued', tone: 'is-gray' },
    ],
  },
}

const ORBIT_TOOLS = [
  { id: 'spark', className: 'slt-ob-1', label: 'Nova Model', note: 'Synthesizing roadmap context across 12 linked pages.' },
  { id: 'burst', className: 'slt-ob-2', label: 'Clover AI', note: 'Verified tone and structure against editorial handbook.' },
  { id: 'knot', className: 'slt-ob-3', label: 'Core Graph', note: 'Resolved 6 cross-team doc dependencies automatically.' },
  { id: 'vault', className: 'slt-ob-4', label: 'Drive Vault', note: 'Indexed 18 shared asset folders for instant citations.' },
  { id: 'hex', className: 'slt-ob-5', label: 'Data Hex', note: 'Pulled latest weekly activation metrics into Acme HQ.' },
  { id: 'arc', className: 'slt-ob-6', label: 'Arc Sync', note: 'Mirrored meeting summaries back into project tracker.' },
]

const PLAYGROUND = [
  {
    id: 'docs',
    label: 'Docs',
    title: 'Write cleanly with modular blocks.',
    desc: 'Every heading, callout, toggle, and checklist snaps into a calm paper canvas that stays fast even on long specs.',
    rows: [
      { label: 'Design review checklist', meta: '/todo' },
      { label: 'Architecture callout note', meta: '/callout' },
      { label: 'Embedded roadmap summary', meta: '/table' },
    ],
  },
  {
    id: 'wiki',
    label: 'Wiki',
    title: 'One verified home for team knowledge.',
    desc: 'Organize onboarding guides, engineering playbooks, and policies with owner badges and automatic review reminders.',
    rows: [
      { label: 'Engineering handbook', meta: 'Verified' },
      { label: 'Incident response runbook', meta: 'Updated 2d' },
      { label: 'Design tokens directory', meta: 'Pinned' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Track milestones without spreadsheet sprawl.',
    desc: 'Switch effortlessly between lists, sprints, and status views while keeping every brief linked to its live tasks.',
    rows: [
      { label: 'Q1 Mobile Refresh', meta: 'In progress' },
      { label: 'Billing v2 Migration', meta: 'In review' },
      { label: 'Docs Search Upgrade', meta: 'Shipped' },
    ],
  },
  {
    id: 'agents',
    label: 'AI Agent',
    title: 'Answers grounded in your real workspace.',
    desc: 'Agents read docs, meetings, and roadmaps directly so summaries, PR drafts, and status reports match team reality.',
    rows: [
      { label: 'Weekly executive brief', meta: 'Generated' },
      { label: '3 bug reports linked to PRs', meta: 'Ready' },
      { label: 'Action items from standup', meta: 'Synced' },
    ],
  },
]

export function SlateSections() {
  const [hqTab, setHqTab] = useState('EPD')
  const [playId, setPlayId] = useState('docs')
  const [billing, setBilling] = useState('annual')
  const [activeToolId, setActiveToolId] = useState('')
  const [isPaused, setIsPaused] = useState(false)

  const hq = HQ_DATA[hqTab]
  const activeTool = ORBIT_TOOLS.find((tool) => tool.id === activeToolId) ?? null
  const playItem = PLAYGROUND.find((item) => item.id === playId) ?? PLAYGROUND[0]

  const plans = [
    {
      name: 'Free',
      price: '$0',
      unit: 'seat',
      items: ['Collaborative blocks & docs', 'Up to 10 guest invites', 'Basic page history'],
      cta: 'Get Slate Free',
    },
    {
      name: 'Business',
      price: billing === 'annual' ? '$12' : '$15',
      unit: 'seat / mo',
      featured: true,
      items: ['Unlimited teamspaces & wikis', 'Workspace-aware AI agents', 'Verified pages & analytics'],
      cta: 'Try Business',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      unit: 'annual',
      items: ['SAML SSO & audit logs', 'Zero data retention controls', 'Dedicated success lead'],
      cta: 'Request Demo',
    },
  ]

  return (
    <>
      <section className="slt-sec slt-context-section" aria-label="Shared context hub">
        <h2 className="slt-center-title">
          Slate knows what your agents don&apos;t.
        </h2>

        <div className={`slt-context-stage ${isPaused ? 'is-paused' : ''}`}>
          <svg className="slt-context-connectors" viewBox="0 0 920 460" fill="none" aria-hidden="true">
            <path d="M138 118 Q210 132 252 174" stroke="#E0DDD6" strokeWidth="1.2" strokeDasharray="4 6" />
            <path d="M80 234 Q166 244 238 258" stroke="#E0DDD6" strokeWidth="1.2" strokeDasharray="4 6" />
            <path d="M780 112 Q720 136 672 174" stroke="#E0DDD6" strokeWidth="1.2" strokeDasharray="4 6" />
            <path d="M810 218 Q734 228 672 246" stroke="#E0DDD6" strokeWidth="1.2" strokeDasharray="4 6" />
          </svg>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-1 ${activeToolId === 'spark' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'spark' ? '' : 'spark')}
            aria-label="Inspect Nova Model integration"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="sltStarGrad" x1="2" y1="2" x2="22" y2="22">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="42%" stopColor="#3b82f6" />
                  <stop offset="76%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10Z" fill="url(#sltStarGrad)" />
            </svg>
          </button>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-2 ${activeToolId === 'burst' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'burst' ? '' : 'burst')}
            aria-label="Inspect Clover AI integration"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
            </svg>
          </button>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-3 ${activeToolId === 'knot' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'knot' ? '' : 'knot')}
            aria-label="Inspect Core Graph integration"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3a9 9 0 0 1 7.8 4.5M21 12a9 9 0 0 1-4.5 7.8M12 21a9 9 0 0 1-7.8-4.5M3 12a9 9 0 0 1 4.5-7.8" />
            </svg>
          </button>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-4 ${activeToolId === 'vault' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'vault' ? '' : 'vault')}
            aria-label="Inspect Drive Vault integration"
          >
            <span style={{ fontSize: '13px', fontWeight: 800, letterSpacing: '-0.03em' }}>box</span>
          </button>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-5 ${activeToolId === 'hex' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'hex' ? '' : 'hex')}
            aria-label="Inspect Data Hex integration"
          >
            <span style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.02em' }}>HEX</span>
          </button>

          <button
            type="button"
            className={`slt-orbit-badge slt-ob-6 ${activeToolId === 'arc' ? 'is-active' : ''}`}
            onClick={() => setActiveToolId(activeToolId === 'arc' ? '' : 'arc')}
            aria-label="Inspect Arc Sync integration"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 19 12 4l7 15M4 14c5-2 11-2 16 0" />
            </svg>
          </button>

          <div className="slt-hq-card">
            <div className="slt-hq-cover" aria-hidden="true" />
            <div className="slt-hq-body">
              <h3 className="slt-hq-title">
                <span className="slt-hq-title-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3 3 10.5h2.5V20h5v-5.5h3V20h5v-9.5H21L12 3Z" />
                  </svg>
                </span>
                Acme HQ
              </h3>

              <div className="slt-hq-controls">
                <div className="slt-hq-tabs" role="tablist" aria-label="Team context">
                  {Object.keys(HQ_DATA).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={hqTab === tab}
                      className={`slt-hq-tab ${hqTab === tab ? 'is-active' : ''}`}
                      onClick={() => setHqTab(tab)}
                    >
                      <span>{tab === 'GTM' ? '★' : tab === 'EPD' ? '✎' : '◉'}</span>
                      <span>{tab}</span>
                    </button>
                  ))}
                </div>

                <span className="slt-hq-filter" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
                    <circle cx="16" cy="7" r="2" />
                    <circle cx="10" cy="17" r="2" />
                  </svg>
                </span>
              </div>

              <div className="slt-task-head">
                <span>Aa Tasks</span>
                <span>Status</span>
              </div>

              <div className="slt-task-list">
                {hq.tasks.map((task) => (
                  <div className="slt-task-item" key={task.name}>
                    <span className="slt-task-name">
                      <span className="slt-task-doc-dot" aria-hidden="true">▤</span>
                      {task.name}
                    </span>
                    <span className={`slt-status-tag ${task.tone}`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="slt-hq-fade" aria-hidden="true" />
          </div>

          <div className="slt-bubble slt-bubble-human" role="status" aria-live="polite">
            <span className="slt-bubble-head">
              {hq.humanName}
              <span className="slt-bubble-dot" aria-hidden="true">●</span>
            </span>
            <div>{hq.humanText}</div>
          </div>

          <div className="slt-bubble slt-bubble-agent" role="status" aria-live="polite">
            <span className="slt-bubble-head">
              Ops Agent
              <span className="slt-bubble-dot" aria-hidden="true">✦</span>
            </span>
            <div>{activeTool ? activeTool.note : hq.agentText}</div>
            {activeTool ? (
              <span className="slt-bubble-source">Source: {activeTool.label}</span>
            ) : null}
          </div>

          <button
            type="button"
            className="slt-pause-btn"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume floating animation' : 'Pause floating animation'}
            aria-pressed={isPaused}
            title={isPaused ? 'Resume motion' : 'Pause motion'}
          >
            {isPaused ? '▶' : '❚❚'}
          </button>
        </div>
      </section>

      <SlateShowcaseDeck />

      <section className="slt-play-wrap" aria-label="Block workspace modes">
        <div className="slt-sec">
          <h2 className="slt-center-title">
            Write. Plan. Collaborate.
          </h2>

          <div className="slt-play-tabs" role="tablist" aria-label="Workspace mode">
            {PLAYGROUND.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={playId === item.id}
                className={`slt-play-tab ${playId === item.id ? 'is-active' : ''}`}
                onClick={() => setPlayId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="slt-play-board">
            <div>
              <h3>{playItem.title}</h3>
              <p>{playItem.desc}</p>
              <button type="button" className="slt-pill-black">
                Explore {playItem.label}
              </button>
            </div>

            <div className="slt-callout">
              {playItem.rows.map((row) => (
                <div className="slt-callout-line" key={row.label}>
                  <span>{row.label}</span>
                  <span>{row.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="slt-sec" aria-label="Pricing">
        <h2 className="slt-center-title">
          Simple plans for calm teams.
        </h2>

        <div className="slt-bill-wrap">
          <div className="slt-bill-toggle" role="group" aria-label="Billing interval">
            <button
              type="button"
              className={`slt-bill-btn ${billing === 'monthly' ? 'is-active' : ''}`}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`slt-bill-btn ${billing === 'annual' ? 'is-active' : ''}`}
              onClick={() => setBilling('annual')}
            >
              Annual (−20%)
            </button>
          </div>
        </div>

        <div className="slt-plans">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`slt-plan ${plan.featured ? 'is-featured' : ''}`}
            >
              <span className="slt-plan-name">{plan.name}</span>
              <div className="slt-plan-price">
                {plan.price}
                <small>/ {plan.unit}</small>
              </div>
              <ul className="slt-plan-list">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button
                type="button"
                className={plan.featured ? 'slt-pill-black' : 'slt-pill-stone'}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
