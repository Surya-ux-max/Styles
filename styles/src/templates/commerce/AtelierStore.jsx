import './atelier.css'

const PRODUCTS = [
  { id: '1', name: 'Fluted Carafe', material: 'Hand-thrown stoneware', price: '$68', shape: 'atl-shape-1' },
  { id: '2', name: 'Cedar Desk Tray', material: 'Oiled Japanese cedar', price: '$54', shape: 'atl-shape-2' },
  { id: '3', name: 'Amber Bowl', material: 'Glazed terracotta', price: '$42', shape: 'atl-shape-3' },
]

export function AtelierStore() {
  return (
    <div className="atl-page">
      <div className="atl-promo">Complimentary shipping on orders over $120</div>

      <header className="atl-nav">
        <span className="atl-brand">Atelier Goods</span>
        <nav className="atl-links" aria-label="Atelier navigation">
          <span>Objects</span>
          <span>Ceramics</span>
          <span>Home</span>
          <span>Journal</span>
        </nav>
        <span className="atl-bag">Bag (2)</span>
      </header>

      <section className="atl-hero">
        <div className="atl-hero-copy">
          <span className="atl-eyebrow">Collection 07 · Quiet Forms</span>
          <h1>Everyday objects made to age with use.</h1>
          <p>
            Small-batch ceramics, timber trays, and linen textiles finished by independent workshops in Lisbon and Mashiko.
          </p>
          <button type="button" className="atl-btn">Shop the collection</button>
        </div>
        <div className="atl-hero-visual" aria-hidden="true">
          <div className="atl-vessel" />
        </div>
      </section>

      <section className="atl-section">
        <div className="atl-section-head">
          <h2>New arrivals</h2>
          <span>View all objects</span>
        </div>
        <div className="atl-products">
          {PRODUCTS.map((product) => (
            <article className="atl-product" key={product.id}>
              <div className="atl-prod-img" aria-hidden="true">
                <div className={product.shape} />
              </div>
              <div className="atl-prod-info">
                <span>{product.name}</span>
                <span className="atl-prod-price">{product.price}</span>
              </div>
              <span className="atl-prod-sub">{product.material}</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="atl-foot">
        <span>Atelier Goods · Lisbon</span>
        <span>Care Guide · Returns · Wholesale</span>
      </footer>
    </div>
  )
}
