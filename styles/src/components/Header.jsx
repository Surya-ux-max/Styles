export function Header({ totalCount }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-glyph" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Styles</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#templates">Templates</a>
          <a href="#details">How it works</a>
        </nav>

        <span className="header-count">{totalCount} templates</span>
      </div>
    </header>
  )
}
