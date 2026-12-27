import { ArrowRightIcon } from './Icons.jsx'

export function Hero() {
  return (
    <section className="hero" id="top">
      <p className="hero-eyebrow">Styles Collection</p>
      <h1 className="hero-title">Clean web design templates.</h1>
      <p className="hero-copy">
        A personal index of design styles we build and explore. Pick any template from the list below to open and view it in full.
      </p>
      <div className="hero-actions">
        <a href="#templates" className="btn-primary">
          <span>View templates</span>
          <ArrowRightIcon size={15} />
        </a>
      </div>
    </section>
  )
}
