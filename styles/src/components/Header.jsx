export function Header({ totalCount }) {
  const countLabel = String(totalCount).padStart(2, '0')

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#top" className="brand-mark">
          <span className="brand-square" aria-hidden="true" />
          <span>Styles</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#index">Templates</a>
          <a href="#principles">Principles</a>
        </nav>

        <span className="header-count">Index {countLabel}</span>
      </div>
    </header>
  )
}
