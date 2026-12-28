import { SwissSections } from './sections/SwissSections.jsx'
import './styles/swiss.css'

const PILLARS = [
  {
    num: '01',
    title: 'Grid',
    text: 'Every block snaps to a twelve-column system bounded by single-pixel rules.',
  },
  {
    num: '02',
    title: 'Type',
    text: 'Flush-left neo-grotesque headlines paired with tabular monospace indexing.',
  },
  {
    num: '03',
    title: 'Contrast',
    text: 'Pure paper white against carbon black, with one disciplined signal-red accent.',
  },
  {
    num: '04',
    title: 'Space',
    text: 'Asymmetric whitespace carries structure without shadows, gradients, or ornament.',
  },
]

const SCALE_ROWS = [
  {
    idx: 'T1',
    sample: 'Form follows clarity.',
    className: 'sws-sample-display',
    spec: '72px / 0.90 / -0.045em',
    role: 'Display',
  },
  {
    idx: 'T2',
    sample: 'Objective visual order',
    className: 'sws-sample-head',
    spec: '28px / 1.15 / -0.025em',
    role: 'Section',
  },
  {
    idx: 'T3',
    sample: 'Readable paragraphs aligned strictly left on a predictable measure.',
    className: 'sws-sample-body',
    spec: '15px / 1.50 / 0.00em',
    role: 'Body',
  },
  {
    idx: 'T4',
    sample: 'INDEX 01 — GRID 12×1 — #E10600',
    className: 'sws-sample-mono',
    spec: '11px / 1.20 / +0.08em',
    role: 'Meta',
  },
]

export function SwissMinimalism() {
  return (
    <div className="sws-page">
      <header className="sws-bar">
        <div className="sws-bar-left">
          <span className="sws-red-sq" aria-hidden="true" />
          <span>Swiss System</span>
        </div>
        <span className="sws-bar-mid">International Typographic Style</span>
        <span className="sws-bar-right">Sheet 01 / 01</span>
      </header>

      <section className="sws-hero">
        <div className="sws-hero-left">
          <span className="sws-kicker">01 · Design System Specimen</span>
          <h1 className="sws-title">
            Grid.
            <br />
            Type.
            <br />
            Clarity.
          </h1>
          <p className="sws-hero-lead">
            An objective layout architecture grounded in mathematical proportion, strict alignment, and stark contrast.
          </p>
        </div>

        <div className="sws-hero-right">
          <div className="sws-poster" aria-hidden="true">
            <div className="sws-block-red" />
            <div className="sws-block-empty">12 / 01</div>
            <div className="sws-block-type">Aa</div>
            <div className="sws-block-black">
              <span>Ratio</span>
              <span>1 : 1.618</span>
            </div>
          </div>
          <div className="sws-poster-meta">
            <span>Base 8px</span>
            <span>Radius 0px</span>
            <span>#E10600</span>
          </div>
        </div>
      </section>

      <section className="sws-pillars" aria-label="System pillars">
        {PILLARS.map((pillar) => (
          <article className="sws-pillar" key={pillar.num}>
            <span className="sws-num">{pillar.num}</span>
            <h2>{pillar.title}</h2>
            <p>{pillar.text}</p>
          </article>
        ))}
      </section>

      <section className="sws-scale" aria-label="Typographic scale">
        <div className="sws-scale-head">
          <span>Typographic Scale</span>
          <span>Inter / JetBrains Mono</span>
        </div>

        {SCALE_ROWS.map((row) => (
          <div className="sws-row" key={row.idx}>
            <span className="sws-row-idx">{row.idx}</span>
            <span className={row.className}>{row.sample}</span>
            <span className="sws-row-spec">{row.spec}</span>
            <span className="sws-row-role">{row.role}</span>
          </div>
        ))}
      </section>

      <SwissSections />

      <footer className="sws-foot">
        <span>Swiss Minimalism · Specimen 01</span>
        <span>0px Radius · Hairline Grid · High Contrast</span>
      </footer>
    </div>
  )
}
