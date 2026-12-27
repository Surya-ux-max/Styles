export function Footer({ totalCount }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span>Styles</span>
        <span>
          {totalCount} {totalCount === 1 ? 'template' : 'templates'} available
        </span>
      </div>
    </footer>
  )
}
