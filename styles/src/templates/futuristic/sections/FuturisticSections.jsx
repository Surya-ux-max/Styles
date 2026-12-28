import { useState } from 'react'

const STAGES = [
  {
    step: 'PHASE 01',
    title: 'Ingest & Index',
    text: 'Parse repositories, documentation, and runtime logs into one unified low-latency context graph.',
    tag: 'sub-20ms sync',
  },
  {
    step: 'PHASE 02',
    title: 'Reason & Compose',
    text: 'Coordinate specialized inference workers to synthesize verified changes with deterministic guardrails.',
    tag: 'isolated sandboxes',
  },
  {
    step: 'PHASE 03',
    title: 'Verify & Deploy',
    text: 'Run synthetic probes, compare latency deltas, and roll out atomically across global edge zones.',
    tag: 'zero-downtime',
  },
]

const BENCHMARKS = {
  latency: [
    { label: 'Frankfurt (EU)', value: '11ms', pct: '92%' },
    { label: 'Virginia (US)', value: '14ms', pct: '84%' },
    { label: 'Tokyo (AP)', value: '17ms', pct: '76%' },
    { label: 'Singapore (AP)', value: '19ms', pct: '70%' },
  ],
  throughput: [
    { label: 'Frankfurt (EU)', value: '14.2k/s', pct: '95%' },
    { label: 'Virginia (US)', value: '13.6k/s', pct: '90%' },
    { label: 'Tokyo (AP)', value: '11.8k/s', pct: '79%' },
    { label: 'Singapore (AP)', value: '10.9k/s', pct: '73%' },
  ],
  memory: [
    { label: 'Frankfurt (EU)', value: '142 MB', pct: '36%' },
    { label: 'Virginia (US)', value: '158 MB', pct: '41%' },
    { label: 'Tokyo (AP)', value: '164 MB', pct: '44%' },
    { label: 'Singapore (AP)', value: '151 MB', pct: '39%' },
  ],
}

const TIERS = [
  {
    name: 'Sandbox',
    price: '$0',
    unit: 'mo',
    items: ['100k monthly tokens', '2 shared regions', 'CLI + REST access'],
    cta: 'Start Free',
  },
  {
    name: 'Cluster',
    price: '$89',
    unit: 'mo',
    highlight: true,
    items: ['Unlimited context graphs', 'Global edge routing', 'Priority telemetry & SLA'],
    cta: 'Deploy Cluster',
  },
  {
    name: 'Dedicated',
    price: 'Custom',
    unit: 'annual',
    items: ['Single-tenant hardware', 'Private VPC peering', '24/7 systems engineering'],
    cta: 'Talk to Team',
  },
]

const FAQS = [
  {
    q: 'How does Aether prevent context drift across releases?',
    a: 'Every snapshot pins an immutable graph hash against your commit SHA, so downstream jobs execute against exact schema state.',
  },
  {
    q: 'Can clusters run inside our own cloud region?',
    a: 'Yes. Dedicated deployments run inside isolated VPC subnets with zero cross-region payload egress.',
  },
  {
    q: 'What happens if an inference hop spikes above threshold?',
    a: 'Traffic shifts automatically to the nearest healthy edge replica within 120 milliseconds without dropping open streams.',
  },
]

export function FuturisticSections() {
  const [metric, setMetric] = useState('latency')
  const [openFaq, setOpenFaq] = useState(0)

  const rows = BENCHMARKS[metric]

  return (
    <>
      <section className="fut-sec fut-sec-alt" aria-label="Architecture pipeline">
        <div className="fut-sec-inner">
          <div className="fut-sec-head">
            <div>
              <span className="fut-sec-kicker">Architecture</span>
              <h2 className="fut-sec-title">Three deterministic execution stages.</h2>
            </div>
            <p className="fut-sec-sub">
              Every task flows through a verifiable pipeline built for calm predictability under burst load.
            </p>
          </div>

          <div className="fut-pipeline">
            {STAGES.map((stage) => (
              <article className="fut-stage-card" key={stage.step}>
                <span className="fut-stage-step">{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                <span className="fut-stage-tag">{stage.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fut-sec" aria-label="Regional telemetry benchmark">
        <div className="fut-sec-inner">
          <div className="fut-sec-head">
            <div>
              <span className="fut-sec-kicker">Telemetry</span>
              <h2 className="fut-sec-title">Live regional performance envelope.</h2>
            </div>

            <div className="fut-bench-tabs" role="tablist" aria-label="Benchmark mode">
              {Object.keys(BENCHMARKS).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={metric === key}
                  className={`fut-bench-tab ${metric === key ? 'is-active' : ''}`}
                  onClick={() => setMetric(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="fut-bench-panel">
            {rows.map((row) => (
              <div className="fut-bench-row" key={row.label}>
                <span className="fut-bench-label">{row.label}</span>
                <div className="fut-bench-track">
                  <div className="fut-bench-fill" style={{ width: row.pct }} />
                </div>
                <span className="fut-bench-val">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fut-sec fut-sec-alt" aria-label="Access tiers">
        <div className="fut-sec-inner">
          <div className="fut-sec-head">
            <div>
              <span className="fut-sec-kicker">Access</span>
              <h2 className="fut-sec-title">Scale from sandbox to dedicated mesh.</h2>
            </div>
          </div>

          <div className="fut-tiers">
            {TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`fut-tier ${tier.highlight ? 'is-highlight' : ''}`}
              >
                <span className="fut-tier-name">{tier.name}</span>
                <div className="fut-tier-price">
                  {tier.price}
                  <small>/ {tier.unit}</small>
                </div>
                <ul className="fut-tier-list">
                  {tier.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={tier.highlight ? 'fut-btn-white' : 'fut-btn-outline'}
                >
                  {tier.cta}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fut-sec" aria-label="Frequently asked questions">
        <div className="fut-sec-inner">
          <div className="fut-sec-head">
            <div>
              <span className="fut-sec-kicker">Specifications FAQ</span>
              <h2 className="fut-sec-title">Common architecture questions.</h2>
            </div>
          </div>

          <div className="fut-faq">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className="fut-faq-item" key={item.q}>
                  <button
                    type="button"
                    className="fut-faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="fut-faq-plus">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen ? <p className="fut-faq-body">{item.a}</p> : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
