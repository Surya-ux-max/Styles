export function Header({ totalCount }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#top" className="brand-mark">Styles</a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#templates">Templates ({totalCount})</a>
        </nav>
      </div>
    </header>
  )
}
