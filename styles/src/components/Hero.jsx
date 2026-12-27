import { ArrowRightIcon, ArrowUpRightIcon } from './Icons.jsx'

export function Hero({ totalCount, onOpenFirst }) {
  const countLabel = String(totalCount).padStart(2, '0')

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-main">
          <p className="hero-eyebrow">Styles · Swiss Minimalism</p>
          <h1 className="hero-title">
            Grid.
            <br />
            Type.
            <br />
            Templates.
          </h1>
        </div>

        <div className="hero-side">
          <p className="hero-copy">
            A focused template index built on strict alignment, clear typographic hierarchy, and zero decorative clutter. Select an entry below to inspect it live.
          </p>

          <div className="hero-meta-grid">
            <div className="hero-meta-cell">
              <span>Available</span>
              <strong>{countLabel} template{totalCount === 1 ? '' : 's'}</strong>
            </div>
            <div className="hero-meta-cell">
              <span>System</span>
              <strong>Swiss / 12-Col</strong>
            </div>
          </div>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={onOpenFirst}>
              <span>Open Swiss Minimalism</span>
              <ArrowUpRightIcon size={15} />
            </button>
            <a href="#index" className="btn-ghost">
              <span>Browse Index</span>
              <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
