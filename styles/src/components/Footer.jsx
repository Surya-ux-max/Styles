export function Footer({ totalCount }) {
  const countLabel = String(totalCount).padStart(2, '0')

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>Styles — Swiss Minimalism</span>
        <span>{countLabel} {totalCount === 1 ? 'Entry' : 'Entries'} · React + Vite</span>
      </div>
    </footer>
  )
}
