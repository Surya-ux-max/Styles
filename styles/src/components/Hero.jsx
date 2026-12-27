import { ArrowRightIcon } from './Icons.jsx'

export function Hero({ totalCount, onPreviewFeatured }) {
  return (
    <section className="hero" id="top">
      <div>
        <p className="hero-eyebrow">Styles · Template Index</p>
        <h1 className="hero-title">
          Layouts ready to <em>inspect</em> and adapt.
        </h1>
      </div>

      <div className="hero-side">
        <p className="hero-copy">
          Browse {totalCount} distinct web templates built with clean typography and modular CSS. Click any card to open a live, responsive preview.
        </p>
        <div className="hero-actions">
          <a href="#templates" className="btn-primary">
            Browse templates
            <ArrowRightIcon size={15} />
          </a>
          <button
            type="button"
            className="btn-ghost"
            onClick={onPreviewFeatured}
          >
            Preview featured
          </button>
        </div>
      </div>
    </section>
  )
}
