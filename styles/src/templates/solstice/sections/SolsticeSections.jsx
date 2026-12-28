import { useEffect, useRef, useState } from 'react'
import { SolsticeTerminal } from '../SolsticeTerminal.jsx'

const CHAPTERS = [
  {
    id: 'ignition',
    num: 'I',
    label: 'Ignition',
    code: 'ACT-01',
    noteTitle: 'Calibrate the environment',
    noteBody: 'Initialize burnt-orange atmospheric tokens and encrypted edge shards before the first build runs.',
    command: 'solstice init --horizon dawn',
    status: 'Environment ready · midnight-01',
    output: [
      { text: '→ Calibrating atmospheric tokens (burnt orange / ivory)' },
      { text: '→ Mounting encrypted edge shards across 8 zones' },
      { text: '✓ First-light build verified in 0.9s', warm: true },
    ],
  },
  {
    id: 'orbit',
    num: 'II',
    label: 'Eclipse',
    code: 'ACT-02',
    noteTitle: 'Align telemetry with narrative',
    noteBody: 'Pin immutable release hashes so latency curves and release prose remain synchronized across teams.',
    command: 'solstice align --orbit steady',
    status: 'Trajectory locked · 0% drift',
    output: [
      { text: '→ Synchronizing telemetry stream with story chapters' },
      { text: '→ Latency envelope stabilized at 12ms median' },
      { text: '✓ Orbital handoff confirmed across nodes', warm: true },
    ],
  },
  {
    id: 'dawn',
    num: 'III',
    label: 'Sunrise',
    code: 'ACT-03',
    noteTitle: 'Promote into daylight',
    noteBody: 'Switch global routing pointers atomically with instant rollback windows across every edge hub.',
    command: 'solstice promote production',
    status: 'Published · horizon.solstice.dev',
    output: [
      { text: '→ Signing immutable release bundle (v2.0)' },
      { text: '→ Cutting over global routing pointers atomically' },
      { text: '✓ Deployment complete. Welcome to dawn.', warm: true },
    ],
  },
]

const FEATURES = [
  {
    num: '01',
    symbol: '◎',
    title: 'Zero-Noise Telemetry',
    text: 'Minimal outlined streams that surface critical latency shifts without harsh dashboard glare.',
    spec: 'p95 < 29ms',
  },
  {
    num: '02',
    symbol: '◐',
    title: 'Atmospheric Depth',
    text: 'Layered obsidian silhouettes and burnt-orange dawn lighting calibrated for extended night focus.',
    spec: 'AAA contrast',
  },
  {
    num: '03',
    symbol: '›_',
    title: 'Scriptable Storytelling',
    text: 'Guide developers through release notes chapter by chapter paired with live CLI transitions.',
    spec: '3-act flow',
  },
  {
    num: '04',
    symbol: '◇',
    title: 'Immutable Snapshots',
    text: 'Every launch state captures exact logs, timing curves, and cryptographic rollback pointers.',
    spec: 'SHA-256 lock',
  },
]

const STORY_ACTS = [
  {
    tag: 'Act I · Dusk',
    title: 'Built after sundown',
    text: 'Born from late-night incident debugging, replacing sterile white walls with calm burnt-orange hierarchy.',
    stat: '01 / Genesis',
    spotTitle: 'Why dark amber works better at night',
    spotBody: 'Warm burnt-orange highlights reduce eye fatigue while keeping critical deployment signals instantly readable without neon saturation.',
    spotMeta: 'Palette contrast: 14.2 : 1',
  },
  {
    tag: 'Act II · Eclipse',
    title: 'Prose paired with terminal',
    text: 'Every engineering milestone sits right beside executable CLI output instead of hiding across separate docs.',
    stat: '02 / Alignment',
    spotTitle: 'Executable narratives shorten onboarding',
    spotBody: 'New engineers replay real release sequences chapter by chapter before touching a single production route.',
    spotMeta: 'Onboarding delta: −42% time',
  },
  {
    tag: 'Act III · Horizon',
    title: 'Scale without visual clutter',
    text: 'Outlined cards, hairline dividers, and scroll-reveal pacing hold clarity from widescreen displays to phones.',
    stat: '03 / Elevation',
    spotTitle: 'Consistent rhythm across every breakpoint',
    spotBody: 'CSS container queries reflow the entire mountain horizon, terminal, and narrative spine without breaking alignment.',
    spotMeta: 'Layout tracks: 100% responsive',
  },
  {
    tag: 'Act IV · Sunrise',
    title: 'Ship with quiet confidence',
    text: 'Atomic global promotions let teams deploy frequently while preserving instant rollback safety nets.',
    stat: '04 / Dawn',
    spotTitle: 'Zero-downtime horizon cutovers',
    spotBody: 'Traffic pointers switch simultaneously across eight active zones with continuous health verification.',
    spotMeta: 'Rollback speed: < 380ms',
  },
]

const REGIONS = [
  { name: 'Frankfurt · eu-central', val: '11ms', pct: '92%' },
  { name: 'Virginia · us-east', val: '14ms', pct: '84%' },
  { name: 'Tokyo · ap-northeast', val: '17ms', pct: '76%' },
  { name: 'Singapore · ap-south', val: '19ms', pct: '70%' },
]

const SPECS = [
  { value: '12ms', label: 'Median edge hop' },
  { value: '99.99%', label: 'Launch uptime SLA' },
  { value: '0', label: 'Cold starts / 24h' },
  { value: '380ms', label: 'Atomic rollback' },
]

function RevealBlock({ children, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.14 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`sol-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

export function SolsticeSections() {
  const [chapterIndex, setChapterIndex] = useState(0)
  const [runKey, setRunKey] = useState(0)
  const [activeAct, setActiveAct] = useState(0)
  const [telMode, setTelMode] = useState('regions')
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const chapter = CHAPTERS[chapterIndex]
  const actSpot = STORY_ACTS[activeAct]

  const selectChapter = (idx) => {
    setChapterIndex(idx)
    setRunKey((k) => k + 1)
  }

  const handleJoin = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setJoined(true)
  }

  return (
    <>
      <section className="sol-sec sol-sec-warm" aria-label="Interactive developer terminal">
        <div className="sol-sec-inner">
          <RevealBlock className="sol-terminal-sec">
            <div>
              <span className="sol-sec-kicker">Developer Console</span>
              <h2 className="sol-sec-title">
                Storytelling paired with <strong>live</strong> execution.
              </h2>
              <p className="sol-sec-sub" style={{ marginTop: '14px' }}>
                Switch chapters to stream each stage directly inside the floating terminal below.
              </p>

              <div className="sol-chapter-tabs" role="tablist" aria-label="Terminal chapters">
                {CHAPTERS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === chapterIndex}
                    className={`sol-ch-tab ${idx === chapterIndex ? 'is-active' : ''}`}
                    onClick={() => selectChapter(idx)}
                  >
                    {item.num} · {item.label}
                  </button>
                ))}
              </div>

              <div className="sol-chapter-note" role="status" aria-live="polite">
                <strong>{chapter.noteTitle}</strong>
                <span>{chapter.noteBody}</span>
              </div>
            </div>

            <SolsticeTerminal
              key={`${chapter.id}-${runKey}`}
              chapter={chapter}
              runKey={runKey}
              onReplay={() => setRunKey((k) => k + 1)}
            />
          </RevealBlock>
        </div>
      </section>

      <section className="sol-sec" aria-label="Outlined capabilities">
        <div className="sol-sec-inner">
          <RevealBlock>
            <div className="sol-sec-head">
              <div>
                <span className="sol-sec-kicker">Core Architecture</span>
                <h2 className="sol-sec-title">
                  Built for <strong>cinematic</strong> clarity.
                </h2>
              </div>
              <p className="sol-sec-sub">
                Outlined dark surfaces remove box heaviness while warm burnt-orange accents guide the eye through each milestone.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock>
            <div className="sol-outlined-grid">
              {FEATURES.map((item) => (
                <article className="sol-outlined-card" key={item.num}>
                  <div className="sol-oc-top">
                    <span className="sol-oc-num">{item.num}</span>
                    <span className="sol-oc-icon" aria-hidden="true">{item.symbol}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="sol-oc-spec">{item.spec}</span>
                </article>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="sol-sec sol-sec-warm" aria-label="Interactive narrative timeline">
        <div className="sol-sec-inner">
          <RevealBlock>
            <div className="sol-sec-head">
              <div>
                <span className="sol-sec-kicker">Narrative Arc</span>
                <h2 className="sol-sec-title">
                  Engineering told in <strong>chapters</strong>.
                </h2>
              </div>
              <p className="sol-sec-sub">
                Select any act along the timeline to inspect the reasoning behind each stage.
              </p>
            </div>
          </RevealBlock>

          <RevealBlock className="sol-story-layout">
            <div className="sol-story-track" role="tablist" aria-label="Story acts">
              {STORY_ACTS.map((act, idx) => (
                <button
                  key={act.tag}
                  type="button"
                  role="tab"
                  aria-selected={activeAct === idx}
                  className={`sol-story-act-btn ${activeAct === idx ? 'is-active' : ''}`}
                  onClick={() => setActiveAct(idx)}
                >
                  <div className="sol-act-row-top">
                    <span className="sol-act-tag">{act.tag}</span>
                    <span className="sol-act-stat">{act.stat}</span>
                  </div>
                  <h3>{act.title}</h3>
                  <p>{act.text}</p>
                </button>
              ))}
            </div>

            <aside className="sol-act-spotlight" aria-live="polite">
              <span className="sol-spot-code">{actSpot.tag}</span>
              <h3>{actSpot.spotTitle}</h3>
              <p>{actSpot.spotBody}</p>
              <div className="sol-spot-specs">
                <span>Highlight</span>
                <strong>{actSpot.spotMeta}</strong>
              </div>
            </aside>
          </RevealBlock>
        </div>
      </section>

      <section className="sol-sec" aria-label="Performance telemetry">
        <div className="sol-sec-inner">
          <RevealBlock>
            <div className="sol-sec-head">
              <div>
                <span className="sol-sec-kicker">Telemetry Envelope</span>
                <h2 className="sol-sec-title">
                  Measured across <strong>every</strong> horizon.
                </h2>
              </div>

              <div className="sol-tel-tabs" role="tablist" aria-label="Telemetry view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={telMode === 'regions'}
                  className={`sol-tel-tab ${telMode === 'regions' ? 'is-active' : ''}`}
                  onClick={() => setTelMode('regions')}
                >
                  Edge Regions
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={telMode === 'metrics'}
                  className={`sol-tel-tab ${telMode === 'metrics' ? 'is-active' : ''}`}
                  onClick={() => setTelMode('metrics')}
                >
                  Key Metrics
                </button>
              </div>
            </div>

            {telMode === 'regions' ? (
              <div className="sol-region-bars">
                {REGIONS.map((region) => (
                  <div className="sol-region-row" key={region.name}>
                    <span className="sol-region-name">{region.name}</span>
                    <div className="sol-region-track">
                      <div className="sol-region-fill" style={{ width: region.pct }} />
                    </div>
                    <span className="sol-region-val">{region.val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="sol-specs-strip">
                {SPECS.map((spec) => (
                  <div className="sol-spec-cell" key={spec.label}>
                    <strong>{spec.value}</strong>
                    <span>{spec.label}</span>
                  </div>
                ))}
              </div>
            )}
          </RevealBlock>
        </div>
      </section>

      <section className="sol-closing" aria-label="Early access dispatch">
        <div className="sol-closing-ring" aria-hidden="true" />
        <div className="sol-closing-orbit" aria-hidden="true" />
        <RevealBlock className="sol-closing-inner">
          <span className="sol-sec-kicker">Next Sunrise · v2.0</span>
          <h2>
            Enter the next <strong>release</strong> window.
          </h2>
          <p>
            Receive early builds, migration notes, and design token updates as Solstice approaches general availability.
          </p>

          {joined ? (
            <span className="sol-waitlist-done" role="status">
              Confirmed — dispatch queued for {email}
            </span>
          ) : (
            <form className="sol-waitlist" onSubmit={handleJoin}>
              <input
                type="email"
                placeholder="you@horizon.dev"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className="sol-btn-orange">
                Request Access
              </button>
            </form>
          )}
        </RevealBlock>
      </section>
    </>
  )
}
