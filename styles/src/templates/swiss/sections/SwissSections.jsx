import { useState } from 'react'

const WORKS = [
  {
    num: '01',
    name: 'Kunsthalle Annual Catalog',
    category: 'Editorial System',
    year: '2026',
    detail: 'Structured 240-page exhibition catalog translating print proportions into an interactive digital reading index.',
    deliverable: 'Grid Spec · Type Scale · Web Edition',
  },
  {
    num: '02',
    name: 'Helvetia Transit Wayfinding',
    category: 'Information Design',
    year: '2025',
    detail: 'High-contrast station timetable interface designed for rapid glance reading at arm length and 20-meter viewing.',
    deliverable: 'Signage System · Display UI',
  },
  {
    num: '03',
    name: 'Archiv Monograph Platform',
    category: 'Digital Archive',
    year: '2025',
    detail: 'Zero-ornament research portal indexing 14,000 architectural drawings with strict tabular sorting and hairline tables.',
    deliverable: 'Design Tokens · Search Index',
  },
  {
    num: '04',
    name: 'Modul Hardware Documentation',
    category: 'Technical Manual',
    year: '2024',
    detail: 'Modular specification sheets pairing isometric schematics with monospace tolerance tables and downloadable PDFs.',
    deliverable: 'Component Kit · Print Sheets',
  },
]

const PLANS = [
  {
    tier: 'Personal',
    price: '$0',
    unit: 'forever',
    items: ['12-column CSS grid tokens', 'Core typographic scale', 'Single project license'],
    cta: 'Use Starter',
  },
  {
    tier: 'Studio',
    price: '$48',
    unit: 'one-time',
    featured: true,
    items: ['Full multi-section templates', 'Figma & CSS variable exports', 'Unlimited client builds'],
    cta: 'Acquire License',
  },
  {
    tier: 'Enterprise',
    price: '$190',
    unit: 'team',
    items: ['Organization-wide token kit', 'Custom print/web specimens', 'Priority review session'],
    cta: 'Contact Desk',
  },
]

const MATRIX_SPECS = [
  { label: 'Columns', value: '12 Equal Tracks' },
  { label: 'Baseline', value: '8px Modular' },
  { label: 'Border', value: '1px Solid Rule' },
  { label: 'Radius', value: '0px Strict' },
]

export function SwissSections() {
  const [openWork, setOpenWork] = useState('01')
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <>
      <section className="sws-sec sws-sec-muted" aria-label="Grid blueprint">
        <div className="sws-sec-head">
          <span className="sws-sec-label">02 · Structural Matrix</span>
          <h2 className="sws-sec-title">Twelve equal tracks governed by hairline rules.</h2>
        </div>

        <div className="sws-matrix" aria-hidden="true">
          {Array.from({ length: 12 }, (_, idx) => {
            const num = String(idx + 1).padStart(2, '0')
            const isAccent = idx === 0 || idx === 7
            return (
              <div
                key={num}
                className={`sws-matrix-col ${isAccent ? 'is-accent' : ''}`}
              >
                <span>{num}</span>
                <span>1FR</span>
              </div>
            )
          })}
        </div>

        <div className="sws-matrix-specs">
          {MATRIX_SPECS.map((spec) => (
            <div className="sws-matrix-spec" key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="sws-sec" aria-label="Selected works archive">
        <div className="sws-sec-head">
          <span className="sws-sec-label">03 · Selected Works</span>
          <h2 className="sws-sec-title">Click any row to inspect project specifications.</h2>
        </div>

        <div className="sws-work-list">
          {WORKS.map((work) => {
            const isOpen = openWork === work.num
            return (
              <div className="sws-work-item" key={work.num}>
                <button
                  type="button"
                  className="sws-work-btn"
                  onClick={() => setOpenWork(isOpen ? '' : work.num)}
                  aria-expanded={isOpen}
                >
                  <span className="sws-work-num">{work.num}</span>
                  <span className="sws-work-name">{work.name}</span>
                  <span className="sws-work-cat">{work.category}</span>
                  <span className="sws-work-year">{work.year}</span>
                  <span className="sws-work-sign">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen ? (
                  <div className="sws-work-detail">
                    <p>{work.detail}</p>
                    <div className="sws-work-meta">
                      <span>Deliverables</span>
                      <strong>{work.deliverable}</strong>
                    </div>
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </section>

      <section className="sws-sec sws-sec-muted" aria-label="System licensing">
        <div className="sws-sec-head">
          <span className="sws-sec-label">04 · Licensing</span>
          <h2 className="sws-sec-title">Three tiers. Zero hidden complexity.</h2>
        </div>

        <div className="sws-plans">
          {PLANS.map((plan) => (
            <article
              key={plan.tier}
              className={`sws-plan ${plan.featured ? 'is-featured' : ''}`}
            >
              <span className="sws-plan-kicker">{plan.tier}</span>
              <div className="sws-plan-price">
                {plan.price}
                <small>/ {plan.unit}</small>
              </div>
              <ul className="sws-plan-list">
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button type="button" className="sws-plan-cta">{plan.cta}</button>
            </article>
          ))}
        </div>
      </section>

      <section className="sws-sec" aria-label="Dispatch signup">
        <div className="sws-contact">
          <div className="sws-contact-copy">
            <h3>Receive the next specimen.</h3>
            <p>Quarterly notes on grid architecture, typographic systems, and modular CSS tokens.</p>
          </div>

          {sent ? (
            <div className="sws-sent-note" role="status">
              Recorded for next dispatch: {email}
            </div>
          ) : (
            <form className="sws-contact-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="name@domain.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
