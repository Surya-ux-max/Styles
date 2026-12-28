import { useState } from 'react'

const WORKSPACES = [
  {
    id: 'learning',
    label: 'Study Studio',
    title: 'Adaptive learning loops that meet every pace.',
    desc: 'Combine lecture transcripts, flashcards, and guided problem sets inside one calm frosted canvas with instant tutor feedback.',
    tags: ['Spaced recall', 'Citation trace', 'Cohort sync'],
    rows: [
      { label: 'Neural Foundations · Module 04', status: '92% complete' },
      { label: 'Practice Set · Matrix Proofs', status: 'AI verified' },
      { label: 'Weekly Reading Summary', status: '3 min read' },
    ],
  },
  {
    id: 'agents',
    label: 'Agent Hub',
    title: 'Coordinate specialized agents without clutter.',
    desc: 'Delegate research, scheduling, and draft reviews to parallel agents that surface only actionable summaries in translucent cards.',
    tags: ['Parallel runs', 'Shared memory', 'Audit trail'],
    rows: [
      { label: 'Tutor Agent · Generating hints', status: 'Active' },
      { label: 'Planner Agent · Syncing deadlines', status: 'Updated 2m' },
      { label: 'Reviewer Agent · Checking tone', status: 'Queued' },
    ],
  },
  {
    id: 'analytics',
    label: 'Progress Map',
    title: 'Clear dashboards built for learners and leads.',
    desc: 'Track engagement trends, completion momentum, and upcoming milestones across teams without spreadsheet fatigue.',
    tags: ['Live cohorts', 'Weekly digest', 'Export CSV'],
    rows: [
      { label: 'Active learners this week', status: '1,482' },
      { label: 'Median completion velocity', status: '+18.4%' },
      { label: 'Satisfaction pulse', status: '4.9 / 5.0' },
    ],
  },
]

const USE_CASES = [
  {
    num: '01',
    title: 'AI learning platforms',
    text: 'Guided lessons, instant practice feedback, and calm progress cards.',
  },
  {
    num: '02',
    title: 'Multi-agent applications',
    text: 'Layered glass workspaces that separate active agents clearly.',
  },
  {
    num: '03',
    title: 'Modern SaaS dashboards',
    text: 'Bright pearl surfaces with crisp KPI hierarchy and soft depth.',
  },
  {
    num: '04',
    title: 'Education technology',
    text: 'Welcoming typography and accessible contrast for long study sessions.',
  },
  {
    num: '05',
    title: 'Productivity applications',
    text: 'Balanced daily planners, focus blocks, and gentle notification chips.',
  },
]

const FAQS = [
  {
    q: 'Does frosted glass stay readable on smaller laptop screens?',
    a: 'Yes. High-opacity translucent panels (72–88% pearl white) paired with deep indigo ink maintain strong contrast over every gradient orb.',
  },
  {
    q: 'Can I swap lavender and ice blue for another brand palette?',
    a: 'Every tint, glow, and glass border is centralized inside styles/tokens.css as --aur-* variables for instant re-theming.',
  },
  {
    q: 'How many agents can run simultaneously in one workspace?',
    a: 'The modular card and tab layout scales cleanly from a single tutor assistant to multi-agent team dashboards.',
  },
]

export function AuroraSections() {
  const [modeId, setModeId] = useState('learning')
  const [billing, setBilling] = useState('monthly')
  const [openFaq, setOpenFaq] = useState(0)

  const mode = WORKSPACES.find((item) => item.id === modeId) ?? WORKSPACES[0]

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      unit: 'mo',
      items: ['1 personal workspace', 'Core Tutor & Planner agents', 'Weekly progress snapshot'],
      cta: 'Start Free',
    },
    {
      name: 'Pro Workspace',
      price: billing === 'annual' ? '$18' : '$24',
      unit: 'mo',
      featured: true,
      items: ['Unlimited multi-agent flows', 'Adaptive study libraries', 'Shared team dashboards'],
      cta: 'Try Pro Free',
    },
    {
      name: 'Campus',
      price: billing === 'annual' ? '$68' : '$85',
      unit: 'seat',
      items: ['Institution-wide SSO', 'Custom cohort analytics', 'Dedicated onboarding'],
      cta: 'Contact Team',
    },
  ]

  return (
    <>
      <section className="aur-sec aur-sec-aurora" aria-label="Workspace modes">
        <div className="aur-sec-inner">
          <div className="aur-sec-head">
            <div>
              <span className="aur-sec-kicker">Interactive Views</span>
              <h2 className="aur-sec-title">One frosted canvas, three workflows.</h2>
            </div>

            <div className="aur-mode-tabs" role="tablist" aria-label="Workspace mode">
              {WORKSPACES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={modeId === item.id}
                  className={`aur-mode-tab ${modeId === item.id ? 'is-active' : ''}`}
                  onClick={() => setModeId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="aur-showcase">
            <div>
              <h3>{mode.title}</h3>
              <p>{mode.desc}</p>
              <div className="aur-showcase-tags">
                {mode.tags.map((tag) => (
                  <span className="aur-tag-chip" key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="aur-showcase-panel">
              {mode.rows.map((row) => (
                <div className="aur-task-row" key={row.label}>
                  <span>{row.label}</span>
                  <span>{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="aur-sec" aria-label="Best suited for">
        <div className="aur-sec-inner">
          <div className="aur-sec-head">
            <div>
              <span className="aur-sec-kicker">Best Suited For</span>
              <h2 className="aur-sec-title">Crafted for modern learning and SaaS teams.</h2>
            </div>
            <p className="aur-sec-sub">
              Light, atmospheric depth keeps complex multi-agent and educational tools calm and inviting.
            </p>
          </div>

          <div className="aur-cases">
            {USE_CASES.map((item) => (
              <article className="aur-case" key={item.num}>
                <span className="aur-case-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aur-sec aur-sec-aurora" aria-label="Pricing plans">
        <div className="aur-sec-inner">
          <div className="aur-sec-head">
            <div>
              <span className="aur-sec-kicker">Pricing</span>
              <h2 className="aur-sec-title">Flexible plans for learners and campuses.</h2>
            </div>

            <div className="aur-mode-tabs" role="group" aria-label="Billing interval">
              <button
                type="button"
                className={`aur-mode-tab ${billing === 'monthly' ? 'is-active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`aur-mode-tab ${billing === 'annual' ? 'is-active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                Annual (−25%)
              </button>
            </div>
          </div>

          <div className="aur-plans">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`aur-plan ${plan.featured ? 'is-featured' : ''}`}
              >
                <span className="aur-plan-name">{plan.name}</span>
                <div className="aur-plan-price">
                  {plan.price}
                  <small>/ {plan.unit}</small>
                </div>
                <ul className="aur-plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={plan.featured ? 'aur-btn-primary' : 'aur-btn-glass'}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="aur-sec" aria-label="FAQ">
        <div className="aur-sec-inner">
          <div className="aur-sec-head">
            <div>
              <span className="aur-sec-kicker">Questions</span>
              <h2 className="aur-sec-title">Everything about Aurora Glass.</h2>
            </div>
          </div>

          <div className="aur-faq">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className="aur-faq-item" key={item.q}>
                  <button
                    type="button"
                    className="aur-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="aur-faq-sign">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen ? <p className="aur-faq-body">{item.a}</p> : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
