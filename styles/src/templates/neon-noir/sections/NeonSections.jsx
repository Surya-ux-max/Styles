import { useState } from 'react'

const FLOW = [
  {
    step: '01 · BUILD',
    title: 'Zero-config edge packaging',
    text: 'Push directly from Git or CLI. Bundles compile into immutable violet snapshots in seconds.',
    cmd: 'noctis build --minify',
  },
  {
    step: '02 · ENCRYPT',
    title: 'Automatic secret isolation',
    text: 'Every runtime worker gets ephemeral mTLS certificates and scoped environment tokens.',
    cmd: 'noctis vault rotate',
  },
  {
    step: '03 · DISTRIBUTE',
    title: 'Global active-active routing',
    text: 'Requests route automatically to the nearest warm PoP with instant rollback protection.',
    cmd: 'noctis promote prod',
  },
]

const REGIONS = [
  { name: 'eu-west-1 · Dublin', ms: '11ms' },
  { name: 'eu-central · Frankfurt', ms: '13ms' },
  { name: 'us-east-1 · Virginia', ms: '14ms' },
  { name: 'us-west-2 · Oregon', ms: '18ms' },
  { name: 'ap-east · Tokyo', ms: '16ms' },
  { name: 'ap-south · Singapore', ms: '19ms' },
]

const FAQS = [
  {
    q: 'Do preview environments share database or secret scopes?',
    a: 'No. Each pull request spins up inside a separate cryptographic namespace with disposable credentials.',
  },
  {
    q: 'How fast can I roll back a production deployment?',
    a: 'Rollbacks switch atomic traffic pointers in under 400ms across every active region without rebuilding.',
  },
  {
    q: 'Can I stream live logs straight into my local terminal?',
    a: 'Yes. Run noctis trace --live to filter status codes, latency spikes, and shard telemetry in real time.',
  },
]

export function NeonSections() {
  const [billing, setBilling] = useState('monthly')
  const [openFaq, setOpenFaq] = useState(0)

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      unit: 'mo',
      items: ['3 edge projects', '100 GB bandwidth', 'CLI preview links'],
      cta: 'Start Free',
    },
    {
      name: 'Pro',
      price: billing === 'annual' ? '$29' : '$39',
      unit: 'mo',
      featured: true,
      items: ['Unlimited edge apps', 'Live trace telemetry', 'Instant atomic rollbacks'],
      cta: 'Upgrade to Pro',
    },
    {
      name: 'Scale',
      price: billing === 'annual' ? '$119' : '$149',
      unit: 'mo',
      items: ['Dedicated violet mesh', 'Custom SLA & mTLS', 'Priority engineering support'],
      cta: 'Launch Scale',
    },
  ]

  return (
    <>
      <section className="nnr-sec" aria-label="Runtime workflow">
        <div className="nnr-sec-inner">
          <div className="nnr-sec-head">
            <div>
              <span className="nnr-sec-kicker">Workflow</span>
              <h2 className="nnr-sec-title">From commit to glowing edge in three steps.</h2>
            </div>
            <p className="nnr-sec-sub">
              No YAML sprawl or manual region wiring — ship resilient runtimes with predictable commands.
            </p>
          </div>

          <div className="nnr-flow">
            {FLOW.map((item) => (
              <article className="nnr-flow-card" key={item.step}>
                <span className="nnr-flow-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <code className="nnr-flow-code">$ {item.cmd}</code>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nnr-sec nnr-sec-glow" aria-label="Pricing plans">
        <div className="nnr-sec-inner">
          <div className="nnr-sec-head">
            <div>
              <span className="nnr-sec-kicker">Pricing</span>
              <h2 className="nnr-sec-title">Transparent compute that scales smoothly.</h2>
            </div>

            <div className="nnr-bill-toggle" role="group" aria-label="Billing interval">
              <button
                type="button"
                className={`nnr-bill-btn ${billing === 'monthly' ? 'is-active' : ''}`}
                onClick={() => setBilling('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`nnr-bill-btn ${billing === 'annual' ? 'is-active' : ''}`}
                onClick={() => setBilling('annual')}
              >
                Annual (−25%)
              </button>
            </div>
          </div>

          <div className="nnr-plans">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`nnr-plan ${plan.featured ? 'is-featured' : ''}`}
              >
                <span className="nnr-plan-name">{plan.name}</span>
                <div className="nnr-plan-price">
                  {plan.price}
                  <small>/ {plan.unit}</small>
                </div>
                <ul className="nnr-plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={plan.featured ? 'nnr-btn-glow' : 'nnr-btn-ghost'}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nnr-sec" aria-label="Global edge regions">
        <div className="nnr-sec-inner">
          <div className="nnr-sec-head">
            <div>
              <span className="nnr-sec-kicker">Network Status</span>
              <h2 className="nnr-sec-title">All six violet edge zones operational.</h2>
            </div>
          </div>

          <div className="nnr-regions">
            {REGIONS.map((region) => (
              <div className="nnr-region" key={region.name}>
                <span className="nnr-region-name">
                  <span className="nnr-status-dot" aria-hidden="true" />
                  {region.name}
                </span>
                <span className="nnr-region-ms">{region.ms}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="nnr-sec nnr-sec-glow" aria-label="Developer FAQ">
        <div className="nnr-sec-inner">
          <div className="nnr-sec-head">
            <div>
              <span className="nnr-sec-kicker">FAQ</span>
              <h2 className="nnr-sec-title">Questions from platform teams.</h2>
            </div>
          </div>

          <div className="nnr-faq">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className={`nnr-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="nnr-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="nnr-faq-sign">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen ? <p className="nnr-faq-body">{item.a}</p> : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
