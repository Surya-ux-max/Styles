import './pulse.css'

const SLOTS = [
  {
    time: '09:00 PST',
    title: 'Keynote & Hardware Reveal',
    text: 'First live demonstration of the acoustic engine and portable studio dock.',
  },
  {
    time: '11:30 PST',
    title: 'Developer SDK Walkthrough',
    text: 'How third-party creators build custom modulation packs in under an hour.',
  },
  {
    time: '14:00 PST',
    title: 'Open Listening Session',
    text: 'Hands-on booths with early engineering prototypes and Q&A.',
  },
]

export function PulseLaunch() {
  return (
    <div className="pls-page">
      <header className="pls-nav">
        <div className="pls-brand">
          <span className="pls-pulse" aria-hidden="true" />
          <span>Pulse 01</span>
        </div>
        <span className="pls-date">Oct 18 · San Francisco &amp; Stream</span>
      </header>

      <section className="pls-hero">
        <span className="pls-eyebrow">Live Announcement Event</span>
        <h1>Sound designed without compromise.</h1>
        <p>
          Join our engineering team for the unveiling of Pulse 01—a pocketable mastering desk built for musicians who travel light.
        </p>
        <div className="pls-form">
          <input
            type="email"
            className="pls-input"
            placeholder="you@studio.com"
            aria-label="Email address"
            readOnly
          />
          <button type="button" className="pls-submit">Reserve seat</button>
        </div>
      </section>

      <section className="pls-schedule" aria-label="Event schedule">
        {SLOTS.map((slot) => (
          <article className="pls-slot" key={slot.time}>
            <span className="pls-slot-time">{slot.time}</span>
            <h3>{slot.title}</h3>
            <p>{slot.text}</p>
          </article>
        ))}
      </section>

      <footer className="pls-foot">
        <span>Limited early-access allocation</span>
        <span>Press Kit · Livestream</span>
      </footer>
    </div>
  )
}
