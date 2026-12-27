export function Footer({ totalCount }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>Styles · Curated Template Gallery</span>
        <span>{totalCount} live templates · React + Vite</span>
      </div>
    </footer>
  )
}
