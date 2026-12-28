import { useState } from 'react'
import heroSculpture from './assets/hero-sculpture.jpg'
import {
  ArrowRightSmallIcon,
  ArrowUpRightSmallIcon,
  BookIcon,
  CompassIcon,
  LayersSwatchIcon,
  PlayOutlineIcon,
  VellumMarkIcon,
  WaveIcon,
} from './EditorialIcons.jsx'
import { EditorialSections } from './sections/EditorialSections.jsx'
import './styles/editorial.css'

const STATS = [
  { value: '18', label: 'Published Issues' },
  { value: '42k', label: 'Monthly Readers' },
  { value: '64', label: 'Material Studies' },
  { value: '04', label: 'Print Editions' },
]

const DECK_ITEMS = [
  {
    id: 'essays',
    code: 'ED-01',
    title: 'Field Essays',
    subtitle: 'Long-form notes on quiet spatial design.',
    tag: '12 min read',
    excerpt:
      'Issue 18 examines daylight modulation across limestone libraries and why slow pacing shapes clearer digital reading environments.',
    Icon: BookIcon,
  },
  {
    id: 'materials',
    code: 'ED-02',
    title: 'Material Index',
    subtitle: 'Glass, stone, and tactile paper studies.',
    tag: '64 swatches',
    excerpt:
      'Cataloged physical surfaces digitized under soft northern light — cast amber glass, honed travertine, linen rag, and unlacquered brass.',
    Icon: LayersSwatchIcon,
  },
  {
    id: 'spatial',
    code: 'ED-03',
    title: 'Living Guides',
    subtitle: 'Interactive diagrams and calm narratives.',
    tag: 'Live edition',
    excerpt:
      'Paired serif essays with responsive cross-sections that shift gently as readers move through proportions, margins, and cadence.',
    Icon: CompassIcon,
  },
  {
    id: 'audio',
    code: 'ED-04',
    title: 'Studio Audio',
    subtitle: 'Recorded conversations with makers.',
    tag: '28 min episode',
    excerpt:
      'Late-afternoon interviews with bookbinders, acoustic architects, and type designers recorded directly inside their workshops.',
    Icon: WaveIcon,
  },
]

const MATERIALS = [
  { name: 'Warm Ivory', color: '#F6F2EC' },
  { name: 'Honed Travertine', color: '#E2D8C9' },
  { name: 'Cast Amber', color: '#C59A72' },
  { name: 'Carbon Ink', color: '#1C1917' },
]

export function EditorialLive() {
  const [activeId, setActiveId] = useState('essays')
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const activeItem = DECK_ITEMS.find((item) => item.id === activeId) ?? DECK_ITEMS[0]

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: nx * -16, y: ny * -12 })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      className="edl-page"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className="edl-crosshair edl-ch-tl" aria-hidden="true" />
      <span className="edl-crosshair edl-ch-tr" aria-hidden="true" />
      <span className="edl-crosshair edl-ch-bl" aria-hidden="true" />
      <span className="edl-crosshair edl-ch-br" aria-hidden="true" />

      <span className="edl-margin-note edl-margin-left" aria-hidden="true">
        35.6762° N · 139.6503° E
      </span>
      <span className="edl-margin-note edl-margin-right" aria-hidden="true">
        VELLUM — SPATIAL JOURNAL
      </span>

      <header className="edl-nav">
        <div className="edl-brand">
          <VellumMarkIcon size={22} />
          <span>Vellum</span>
        </div>

        <nav className="edl-links" aria-label="Vellum navigation">
          <span>Editions</span>
          <span>Materials</span>
          <span>Archive</span>
          <span>Audio</span>
        </nav>

        <div className="edl-nav-actions">
          <button type="button" className="edl-link-btn">Sign in</button>
          <button type="button" className="edl-pill-cta">
            <span>Read Issue</span>
            <ArrowUpRightSmallIcon size={13} />
          </button>
        </div>
      </header>

      <section className="edl-hero-stage">
        <div className="edl-sculpture-wrap" aria-hidden="true">
          <img
            src={heroSculpture}
            alt=""
            className="edl-sculpture-img"
            style={{
              transform: `scale(1.04) translate(${offset.x}px, ${offset.y}px)`,
            }}
          />
        </div>
        <div className="edl-sculpture-wash" aria-hidden="true" />
        <div className="edl-ambient-light" aria-hidden="true" />

        <div className="edl-hero-inner">
          <div>
            <div className="edl-eyebrow-pill">
              <span className="edl-eyebrow-dot" aria-hidden="true" />
              <span>Edition 18 · Living Monograph</span>
            </div>

            <h1 className="edl-headline">
              A Quiet Journal
              <br />
              for Form &amp; <em>Material</em>
            </h1>

            <p className="edl-lead">
              Vellum brings architectural photography, tactile studies, and interactive essays together in one unhurried reading space.
            </p>

            <div className="edl-cta-row">
              <button type="button" className="edl-pill-cta">
                <span>Explore Edition</span>
                <ArrowUpRightSmallIcon size={14} />
              </button>
              <button type="button" className="edl-outline-cta">
                <PlayOutlineIcon size={13} />
                <span>Studio Film (3 min)</span>
              </button>
            </div>

            <div className="edl-stats" aria-label="Publication stats">
              {STATS.map((stat) => (
                <div className="edl-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="edl-catalog-tag" aria-label="Catalog details">
            <strong>[CATALOG VL-2026]</strong>
            Cast Amber Glass
            <br />
            Honed Travertine
            <br />
            Cotton Rag Paper
            <br />
            Natural Daylight
          </aside>
        </div>
      </section>

      <section className="edl-deck-wrap" aria-label="Interactive sections">
        <div className="edl-cards">
          {DECK_ITEMS.map(({ id, title, subtitle, Icon }) => {
            const isActive = id === activeId
            return (
              <button
                key={id}
                type="button"
                className={`edl-card ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(id)}
                aria-pressed={isActive}
              >
                <div className="edl-card-top">
                  <span className="edl-card-icon">
                    <Icon size={18} />
                  </span>
                  <span className="edl-card-arrow">
                    <ArrowRightSmallIcon size={15} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{subtitle}</p>
              </button>
            )
          })}
        </div>

        <div className="edl-dispatch" role="status" aria-live="polite">
          <span className="edl-dispatch-meta">
            {activeItem.code} · {activeItem.title}
          </span>
          <p className="edl-dispatch-copy">{activeItem.excerpt}</p>
          <span className="edl-dispatch-tag">{activeItem.tag}</span>
        </div>
      </section>

      <section className="edl-materials" aria-label="Material palette">
        <div className="edl-materials-inner">
          <div className="edl-material-list">
            {MATERIALS.map((mat) => (
              <span className="edl-material-item" key={mat.name}>
                <span
                  className="edl-mat-chip"
                  style={{ backgroundColor: mat.color }}
                />
                {mat.name}
              </span>
            ))}
          </div>
          <span className="edl-section-spec">Section A-1 · Scale 1:20</span>
        </div>
      </section>

      <EditorialSections />

      <footer className="edl-foot">
        <div className="edl-foot-inner">
          <span>Vellum Press · Editorial Live</span>
          <span>Serif Display · Cast Glass · Interactive Dispatch</span>
        </div>
      </footer>
    </div>
  )
}
