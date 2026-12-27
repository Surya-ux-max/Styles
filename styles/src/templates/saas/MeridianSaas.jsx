import './meridian.css'

const BARS = [
  { label: 'Mon', height: '42%' },
  { label: 'Tue', height: '64%' },
  { label: 'Wed', height: '55%' },
  { label: 'Thu', height: '82%' },
  { label: 'Fri', height: '96%', peak: true },
  { label: 'Sat', height: '68%' },
  { label: 'Sun', height: '74%' },
]

const FEATURES = [
  {
    num: '01',
    title: 'Cohort Attribution',
    text: 'Trace every activation event back to the release, campaign, or partner channel that moved it.',
  },
  {
    num: '02',
    title: 'Anomaly Digests',
    text: 'Receive quiet morning briefs highlighting metric shifts before weekly standups begin.',
  },
  {
    num: '03',
    title: 'Shared Workbooks',
    text: 'Turn SQL views into annotated executive pages with live read-only links.',
  },
]

export function MeridianSaas() {
  return (
    <div className="mrd-page">
      <header className="mrd-nav">
        <div className="mrd-brand">
          <span className="mrd-logo" aria-hidden="true" />
          <span>Meridian</span>
        </div>
        <nav className="mrd-links" aria-label="Meridian navigation">
          <span>Platform</span>
          <span>Pricing</span>
          <span>Changelog</span>
          <span>Docs</span>
        </nav>
        <div className="mrd-nav-actions">
          <button type="button" className="mrd-btn">Sign in</button>
          <button type="button" className="mrd-btn mrd-btn-primary">Start trial</button>
        </div>
      </header>

      <section className="mrd-hero">
        <span className="mrd-pill">Release 4.2 · Real-time pipelines</span>
        <h1>Clarity for revenue and product teams.</h1>
        <p>
          Connect billing, product telemetry, and support queues into one fast workspace built for decisions instead of spreadsheets.
        </p>
        <div className="mrd-hero-cta">
          <button type="button" className="mrd-btn mrd-btn-primary">Book a walkthrough</button>
          <button type="button" className="mrd-btn">View sample workspace</button>
        </div>
      </section>

      <div className="mrd-dashboard">
        <div className="mrd-dash-top">
          <div className="mrd-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>workspace / q4-retention</span>
          <span>Live</span>
        </div>
        <div className="mrd-kpi-grid">
          <div className="mrd-kpi">
            <div className="mrd-kpi-label">Net Revenue Retention</div>
            <div className="mrd-kpi-val">
              128.4% <span className="mrd-delta">+4.2%</span>
            </div>
          </div>
          <div className="mrd-kpi">
            <div className="mrd-kpi-label">Weekly Active Workspaces</div>
            <div className="mrd-kpi-val">
              14,820 <span className="mrd-delta">+11.8%</span>
            </div>
          </div>
          <div className="mrd-kpi">
            <div className="mrd-kpi-label">Median Time to Insight</div>
            <div className="mrd-kpi-val">
              1.4m <span className="mrd-delta">-38%</span>
            </div>
          </div>
        </div>
        <div className="mrd-chart" aria-label="Weekly usage chart">
          {BARS.map((bar) => (
            <div className="mrd-bar-col" key={bar.label}>
              <div
                className={`mrd-bar ${bar.peak ? 'is-peak' : ''}`}
                style={{ height: bar.height }}
              />
              <span className="mrd-bar-label">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="mrd-features">
        {FEATURES.map((item) => (
          <article className="mrd-feature-card" key={item.num}>
            <span className="mrd-feature-num">{item.num}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <footer className="mrd-foot">
        <span>Meridian Analytics Inc.</span>
        <span>SOC 2 Type II · GDPR Ready</span>
      </footer>
    </div>
  )
}
