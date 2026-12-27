import './folio.css'

const DISPATCHES = [
  {
    kicker: 'Design',
    title: 'Why paper proportions still outlive responsive breakpoints',
    summary: 'Notes from typesetting four digital monographs using classical book margins.',
  },
  {
    kicker: 'Culture',
    title: 'Listening rooms and the return of deliberate attention',
    summary: 'Inside three neighborhood vinyl cafés built around acoustic calm.',
  },
  {
    kicker: 'Craft',
    title: 'Small tools made for ten-year lifespans',
    summary: 'A field survey of hardware instruments that refuse annual upgrades.',
  },
]

export function FolioJournal() {
  return (
    <div className="fol-page">
      <header className="fol-masthead">
        <div className="fol-issue">Issue No. 18 · Autumn Edition</div>
        <h1 className="fol-title">Folio Journal</h1>
        <nav className="fol-subbar" aria-label="Folio sections">
          <span>Essays</span>
          <span>Architecture</span>
          <span>Interviews</span>
          <span>Archive</span>
        </nav>
      </header>

      <section className="fol-grid">
        <article className="fol-lead">
          <div className="fol-lead-img" aria-hidden="true" />
          <span className="fol-kicker">Feature Essay · 12 min read</span>
          <h2>Designing slower interfaces in an era of relentless speed.</h2>
          <p>
            When every screen competes for the first millisecond of gaze, restraint becomes a radical editorial decision. We spoke with six typographers and engineers building calm digital spaces.
          </p>
          <span className="fol-byline">By Hannah Lindholm · Photography by Kenji Sato</span>
        </article>

        <aside className="fol-rail" aria-label="Recent dispatches">
          {DISPATCHES.map((item) => (
            <article className="fol-item" key={item.title}>
              <span className="fol-kicker">{item.kicker}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </aside>
      </section>

      <section className="fol-quote">
        <blockquote>
          “Good typography removes the friction between an idea and the person generous enough to read it.”
        </blockquote>
        <cite>— From the conversation on editorial software</cite>
      </section>

      <footer className="fol-foot">
        <span>Printed digitally every quarter</span>
        <span>Subscribe · RSS</span>
      </footer>
    </div>
  )
}
