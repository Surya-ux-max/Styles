import { useState } from 'react'
import { SlateShowcaseDeck } from '../SlateShowcaseDeck.jsx'

const HQ_TABS = {
  GTM: [
    { name: 'Launch press brief', status: 'Done', tone: 'is-green' },
    { name: 'Partner deck updates', status: 'Merge', tone: 'is-amber' },
    { name: 'Customer webinar outline', status: 'Queued', tone: 'is-gray' },
  ],
  EPD: [
    { name: 'Fix mobile sidebar scroll', status: 'Done', tone: 'is-green' },
    { name: 'Ship whiteboard blocks', status: 'Merge', tone: 'is-amber' },
    { name: 'Audit token contrast', status: 'Queued', tone: 'is-gray' },
  ],
  CX: [
    { name: 'Refresh onboarding guide', status: 'Done', tone: 'is-green' },
    { name: 'Summarize Q4 feedback', status: 'Merge', tone: 'is-amber' },
    { name: 'Update SLA handbook', status: 'Queued', tone: 'is-gray' },
  ],
}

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

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    unit: 'seat',
    items: ['Collaborative blocks & docs', 'Up to 10 guest invites', 'Basic page history'],
    cta: 'Get Slate Free',
  },
  {
    name: 'Business',
    price: '$15',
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

export function SlateSections() {
  const [hqTab, setHqTab] = useState('EPD')
  const [playId, setPlayId] = useState('docs')

  const hqTasks = HQ_TABS[hqTab]
  const playItem = PLAYGROUND.find((item) => item.id === playId) ?? PLAYGROUND[0]

  return (
    <>
      <section className="slt-sec" aria-label="Shared context hub">
        <h2 className="slt-center-title">
          Slate knows what your agents don&apos;t.
        </h2>

        <div className="slt-context-stage">
          <span className="slt-orbit-badge slt-ob-1" aria-hidden="true">✦</span>
          <span className="slt-orbit-badge slt-ob-2" aria-hidden="true">✳</span>
          <span className="slt-orbit-badge slt-ob-3" aria-hidden="true">⌘</span>
          <span className="slt-orbit-badge slt-ob-4" aria-hidden="true">box</span>
          <span className="slt-orbit-badge slt-ob-5" aria-hidden="true">HEX</span>
          <span className="slt-orbit-badge slt-ob-6" aria-hidden="true">A</span>

          <div className="slt-hq-card">
            <div className="slt-hq-cover" aria-hidden="true" />
            <div className="slt-hq-body">
              <h3 className="slt-hq-title">⌂ Acme HQ</h3>

              <div className="slt-hq-tabs" role="tablist" aria-label="Team context">
                {Object.keys(HQ_TABS).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={hqTab === tab}
                    className={`slt-hq-tab ${hqTab === tab ? 'is-active' : ''}`}
                    onClick={() => setHqTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="slt-task-list">
                {hqTasks.map((task) => (
                  <div className="slt-task-item" key={task.name}>
                    <span>{task.name}</span>
                    <span className={`slt-status-tag ${task.tone}`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="slt-bubble slt-bubble-human">
            <strong>Maya · Product</strong>
            Review the bug triage notes and prioritize homepage polish for Friday.
          </div>

          <div className="slt-bubble slt-bubble-agent">
            <strong>Ops Agent</strong>
            Updated 3 tickets in {hqTab} to Merge and drafted release notes from spec.
          </div>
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

        <div className="slt-plans">
          {PLANS.map((plan) => (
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
