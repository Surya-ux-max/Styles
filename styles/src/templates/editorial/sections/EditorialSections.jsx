import { useState } from 'react'

const ARCHIVE = [
  {
    no: 'NO. 18',
    title: 'Stone & Filtered Daylight',
    desc: 'Monograph on travertine sanctuaries and quiet reading rooms.',
    date: 'Autumn 2026',
  },
  {
    no: 'NO. 17',
    title: 'The Slow Interface',
    desc: 'How book margins and cadence translate into modern software.',
    date: 'Summer 2026',
  },
  {
    no: 'NO. 16',
    title: 'Cast Glass Acoustics',
    desc: 'Refractive panels engineered to soften dense studio environments.',
    date: 'Spring 2026',
  },
  {
    no: 'NO. 15',
    title: 'Paper That Remembers',
    desc: 'Inside four family-run cotton mills producing archival stock.',
    date: 'Winter 2025',
  },
]

const STUDIOS = [
  {
    city: 'Kyoto',
    name: 'Mori Craft Lab',
    note: 'Hand-finished timber joinery and subtle natural oil finishes.',
  },
  {
    city: 'Lisbon',
    name: 'Atelier Cal',
    note: 'Architectural plaster studies and warm limestone casting.',
  },
  {
    city: 'Zurich',
    name: 'Keller Type',
    note: 'Editorial serif revivals calibrated for digital ink and print.',
  },
  {
    city: 'Copenhagen',
    name: 'Nord Light',
    note: 'Diffused glass fixtures shaped around northern winter sun.',
  },
]

export function EditorialSections() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
  }

  return (
    <>
      <section className="edl-sec edl-sec-soft" aria-label="Featured monograph">
        <div className="edl-sec-inner">
          <div className="edl-sec-head">
            <div>
              <span className="edl-sec-kicker">Featured Reading</span>
              <h2 className="edl-sec-title">On quiet spaces and <em>living</em> light</h2>
            </div>
            <span className="edl-sec-note">Chapter 02 · Excerpt</span>
          </div>

          <div className="edl-spread">
            <div className="edl-article">
              <p>
                Architecture rarely speaks through volume alone. In rooms shaped with honed stone and translucent glass, the afternoon sun becomes an unhurried editor—highlighting edges, softening corners, and giving attention a place to settle.
              </p>
              <p>
                Digital pages deserve that same generosity. When spacing breathes and typography honors natural rhythm, readers linger instead of scanning past the surface.
              </p>
            </div>

            <div className="edl-pullquote">
              <blockquote>
                “Restraint is not the absence of detail; it is choosing the single detail worthy of quiet daylight.”
              </blockquote>
              <cite>— Elena Hartmann, Issue 18 Essay</cite>
            </div>
          </div>
        </div>
      </section>

      <section className="edl-sec" aria-label="Archive issues">
        <div className="edl-sec-inner">
          <div className="edl-sec-head">
            <div>
              <span className="edl-sec-kicker">Backlist Index</span>
              <h2 className="edl-sec-title">Recent seasonal editions</h2>
            </div>
            <span className="edl-sec-note">2025 — 2026</span>
          </div>

          <div className="edl-archive-list">
            {ARCHIVE.map((item) => (
              <article className="edl-archive-row" key={item.no}>
                <span className="edl-archive-no">{item.no}</span>
                <h3 className="edl-archive-title">{item.title}</h3>
                <p className="edl-archive-desc">{item.desc}</p>
                <span className="edl-archive-date">{item.date}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edl-sec edl-sec-soft" aria-label="Collaborating studios">
        <div className="edl-sec-inner">
          <div className="edl-sec-head">
            <div>
              <span className="edl-sec-kicker">Collaborators</span>
              <h2 className="edl-sec-title">Studios featured in this volume</h2>
            </div>
          </div>

          <div className="edl-studios">
            {STUDIOS.map((studio) => (
              <article className="edl-studio-card" key={studio.name}>
                <span className="edl-studio-city">{studio.city}</span>
                <h3>{studio.name}</h3>
                <p>{studio.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="edl-sec" aria-label="Quarterly subscription">
        <div className="edl-sec-inner">
          <div className="edl-sub-wrap">
            <div className="edl-sub-copy">
              <span className="edl-sec-kicker">Quarterly Letter</span>
              <h2 className="edl-sec-title">Slow dispatches, four times a year.</h2>
              <p>Receive new digital editions, material swatches, and workshop audio notes directly in your inbox.</p>
            </div>

            {subscribed ? (
              <div className="edl-sub-confirm" role="status">
                Thank you — Issue 19 will be delivered to <strong>{email}</strong>.
              </div>
            ) : (
              <form className="edl-sub-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="reader@vellum.press"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-label="Email address"
                />
                <button type="submit" className="edl-pill-cta">Join list</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
