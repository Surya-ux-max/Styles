import './swiss.css'

const principles = [
  { number: '01', title: 'Clarity first', detail: 'Every element earns its place.' },
  { number: '02', title: 'Built on a grid', detail: 'Structure creates room to move.' },
  { number: '03', title: 'Type does the work', detail: 'A clear voice, without the noise.' },
]

function SwissTemplate() {
  return (
    <main className="swiss-template">
      <header className="swiss-header swiss-grid">
        <a className="swiss-wordmark" href="#top" aria-label="Forma home">
          forma<span>.</span>
        </a>
        <p className="swiss-header-note">Independent design practice<br />Zurich · 2025</p>
        <nav className="swiss-nav" aria-label="Main navigation">
          <a href="#approach">Approach</a>
          <a href="#work">Selected work</a>
          <a href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="swiss-hero swiss-grid" id="top">
        <p className="swiss-kicker"><span className="swiss-dot" /> Design with intention</p>
        <h1>Make space<br />for <span>what matters.</span></h1>
        <div className="swiss-hero-aside">
          <span className="swiss-aside-index">01 — 03</span>
          <p>We build identities and digital experiences with clarity, character, and a little less noise.</p>
          <a className="swiss-arrow-link" href="#approach">Discover our approach <span aria-hidden="true">↓</span></a>
        </div>
        <div className="swiss-hero-mark" aria-hidden="true">
          <span className="swiss-mark-cross">+</span>
          <span className="swiss-mark-label">FORM<br />FOLLOWS<br />MEANING</span>
          <span className="swiss-mark-circle" />
        </div>
        <p className="swiss-hero-caption">Independent by nature.<br />Considered by design.</p>
      </section>

      <section className="swiss-intro swiss-grid" id="approach">
        <p className="swiss-section-label"><span>01</span> / Our approach</p>
        <h2>Good design is<br />not decoration.<br /><span>It is direction.</span></h2>
        <div className="swiss-intro-copy">
          <p>We help ambitious people turn complex ideas into clear, memorable experiences. Thoughtful systems make room for bold ideas — and make them last.</p>
          <a className="swiss-text-link" href="#contact">More about Forma <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="swiss-work swiss-grid" id="work">
        <div className="swiss-work-heading">
          <p className="swiss-section-label"><span>02</span> / Selected work</p>
          <p className="swiss-work-count">A few things we’ve made <span>↘</span></p>
        </div>
        <a className="swiss-project swiss-project-primary" href="#contact">
          <div className="swiss-project-art swiss-art-one" aria-label="Abstract orange and blue poster composition">
            <span className="swiss-art-one-circle" />
            <span className="swiss-art-one-block" />
            <span className="swiss-art-one-type">MOVE<br />WITH<br />PURPOSE</span>
            <span className="swiss-art-one-small">KULTURHAUS · 2025</span>
          </div>
          <div className="swiss-project-meta"><span>01 / Kulturhaus identity</span><span>Culture · Identity</span></div>
        </a>
        <a className="swiss-project swiss-project-secondary" href="#contact">
          <div className="swiss-project-art swiss-art-two" aria-label="Minimal green packaging design">
            <span className="swiss-art-two-sun" />
            <span className="swiss-art-two-label">GUT<br />GENUG<span>®</span></span>
            <span className="swiss-art-two-foot">GOOD THINGS, GROWN SLOWLY.</span>
          </div>
          <div className="swiss-project-meta"><span>02 / Gutgenug packaging</span><span>Food · Packaging</span></div>
        </a>
      </section>

      <section className="swiss-principles swiss-grid">
        <p className="swiss-section-label"><span>03</span> / What we believe</p>
        <div className="swiss-principle-list">
          {principles.map((principle) => (
            <article className="swiss-principle" key={principle.number}>
              <span className="swiss-principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.detail}</p>
              <span className="swiss-principle-plus" aria-hidden="true">+</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="swiss-footer swiss-grid" id="contact">
        <p className="swiss-section-label"><span>04</span> / Start a conversation</p>
        <h2>Have a good<br />one in mind<span>?</span></h2>
        <a className="swiss-contact-link" href="mailto:hello@forma.studio">Tell us about it <span aria-hidden="true">↗</span></a>
        <div className="swiss-footer-bottom">
          <a className="swiss-wordmark" href="#top">forma<span>.</span></a>
          <p>Zurich, Switzerland<br />Available everywhere</p>
          <p>© Forma Studio 2025<br />Made with intention.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  )
}

export default SwissTemplate
