import './kora.css'

const PLATES = [
  { id: '1', title: 'Sora Botanicals', year: '2026', className: 'kora-art-1' },
  { id: '2', title: 'Monolith Press', year: '2025', className: 'kora-art-2' },
  { id: '3', title: 'Linden Architects', year: '2025', className: 'kora-art-3' },
]

const INDEX = [
  { num: '01', client: 'Kanso Audio Systems', role: 'Brand & Digital Flagship', year: '2026' },
  { num: '02', client: 'Nordic Print Biennial', role: 'Exhibition Identity', year: '2025' },
  { num: '03', client: 'Harbor Ceramic Co.', role: 'Art Direction & Web', year: '2025' },
  { num: '04', client: 'Vespera Coffee', role: 'Packaging & Storefront', year: '2024' },
]

export function KoraPortfolio() {
  return (
    <div className="kora-page">
      <header className="kora-top">
        <span className="kora-name">Kora Studio</span>
        <nav className="kora-nav" aria-label="Kora navigation">
          <span>Work</span>
          <span>Archive</span>
          <span>About</span>
          <span>Contact</span>
        </nav>
      </header>

      <section className="kora-hero">
        <h1>
          Quiet identity systems and <em>considered</em> digital work.
        </h1>
        <div>
          <p className="kora-bio">
            Independent design practice based in Kyoto and Copenhagen. Partnering with founders, publishers, and cultural institutions.
          </p>
          <span className="kora-status">
            <span className="kora-dot" aria-hidden="true" />
            Booking Q2 2027 commissions
          </span>
        </div>
      </section>

      <section className="kora-plates" aria-label="Selected projects">
        {PLATES.map((plate) => (
          <div className="kora-plate" key={plate.id}>
            <div className={`kora-art ${plate.className}`} />
            <div className="kora-plate-meta">
              <span>{plate.title}</span>
              <span>{plate.year}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="kora-index" aria-label="Project archive">
        {INDEX.map((row) => (
          <div className="kora-row" key={row.num}>
            <span className="kora-row-num">{row.num}</span>
            <span>{row.client}</span>
            <span className="kora-row-role">{row.role}</span>
            <span className="kora-row-year">{row.year}</span>
          </div>
        ))}
      </section>

      <footer className="kora-foot">
        <span>hello@korastudio.example</span>
        <span>Instagram · Are.na · Read.cv</span>
      </footer>
    </div>
  )
}
