import { useEffect, useRef, useState } from 'react'
import { SolsticeTerminal } from '../SolsticeTerminal.jsx'

const CHAPTERS = [
  {
    id: 'ignition',
    num: 'I',
    label: 'Ignition',
    code: 'ACT-01',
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
    title: 'Zero-Noise Telemetry',
    text: 'Minimal outlined streams that surface critical latency shifts without dashboard glare.',
  },
  {
    num: '02',
    title: 'Atmospheric Depth',
    text: 'Layered obsidian silhouettes and burnt-orange dawn lighting calibrated for night focus.',
  },
  {
    num: '03',
    title: 'Scriptable Storytelling',
    text: 'Guide developers through release notes chapter by chapter with live CLI transitions.',
  },
  {
    num: '04',
    title: 'Immutable Snapshots',
    text: 'Every launch state captures exact logs, timing curves, and rollback pointers.',
  },
]

const STORY_ACTS = [
  {
    tag: 'Act I · Dusk',
    title: 'A quiet workspace built after sundown',
    text: 'Born from late-night incident debugging, Solstice replaces sterile white walls with warm amber contrast and calm horizontal sightlines.',
    stat: '01 / Genesis',
  },
  {
    tag: 'Act II · Eclipse',
    title: 'Alignment between prose and terminal',
    text: 'Instead of scattering documentation across tabs, every engineering milestone pairs plain narrative directly alongside live executable output.',
    stat: '02 / Alignment',
  },
  {
    tag: 'Act III · Horizon',
    title: 'Scales across teams without noise',
    text: 'Outlined cards, disciplined typography, and subtle scroll reveals keep complex release pages legible from wide monitors down to mobile.',
    stat: '03 / Elevation',
  },
]

const SPECS = [
  { value: '12ms', label: 'Global edge hop' },
  { value: '99.99%', label: 'Launch uptime SLA' },
  { value: '4 Acts', label: 'Narrative pacing' },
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
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const chapter = CHAPTERS[chapterIndex]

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
                  <span className="sol-oc-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="sol-sec sol-sec-warm" aria-label="Storytelling narrative timeline">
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
                Smooth transitions pace the reader from quiet discovery down to deployment confidence.
              </p>
            </div>
          </RevealBlock>

          <div className="sol-story-track">
            {STORY_ACTS.map((act) => (
              <RevealBlock key={act.tag}>
                <article className="sol-story-act">
                  <span className="sol-act-tag">{act.tag}</span>
                  <div className="sol-act-copy">
                    <h3>{act.title}</h3>
                    <p>{act.text}</p>
                  </div>
                  <span className="sol-act-stat">{act.stat}</span>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-sec" aria-label="Performance envelope">
        <div className="sol-sec-inner">
          <RevealBlock>
            <div className="sol-specs-strip">
              {SPECS.map((spec) => (
                <div className="sol-spec-cell" key={spec.label}>
                  <strong>{spec.value}</strong>
                  <span>{spec.label}</span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="sol-closing" aria-label="Early access dispatch">
        <div className="sol-closing-ring" aria-hidden="true" />
        <RevealBlock className="sol-closing-inner">
          <span className="sol-sec-kicker">Next Sunrise</span>
          <h2>Enter the next release window.</h2>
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
