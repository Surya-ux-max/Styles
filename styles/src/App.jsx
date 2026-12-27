import { useCallback, useEffect, useMemo, useState } from 'react'
import { TEMPLATES } from './data/templates.js'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { TemplateGrid } from './components/TemplateGrid.jsx'
import { TemplateViewer } from './components/TemplateViewer.jsx'
import { Footer } from './components/Footer.jsx'
import { GridViewIcon, ListViewIcon, SearchIcon } from './components/Icons.jsx'
import './styles/landing.css'
import './styles/viewer.css'

function readTemplateIdFromHash() {
  const hash = window.location.hash
  if (!hash.startsWith('#template=')) return null
  const id = decodeURIComponent(hash.slice('#template='.length))
  return TEMPLATES.some((item) => item.id === id) ? id : null
}

function App() {
  const [selectedId, setSelectedId] = useState(() => readTemplateIdFromHash())
  const [viewMode, setViewMode] = useState('grid')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const syncFromHash = () => setSelectedId(readTemplateIdFromHash())
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const openTemplate = useCallback((template) => {
    setSelectedId(template.id)
    window.history.replaceState(null, '', `#template=${encodeURIComponent(template.id)}`)
  }, [])

  const closeViewer = useCallback(() => {
    setSelectedId(null)
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return TEMPLATES
    return TEMPLATES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.discipline.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.typography.toLowerCase().includes(q),
    )
  }, [searchQuery])

  const selectedIndex = useMemo(
    () => TEMPLATES.findIndex((item) => item.id === selectedId),
    [selectedId],
  )
  const selectedTemplate = selectedIndex >= 0 ? TEMPLATES[selectedIndex] : null

  const handlePrevious = useCallback(() => {
    if (selectedIndex < 0 || TEMPLATES.length < 2) return
    const nextIdx = (selectedIndex - 1 + TEMPLATES.length) % TEMPLATES.length
    openTemplate(TEMPLATES[nextIdx])
  }, [selectedIndex, openTemplate])

  const handleNext = useCallback(() => {
    if (selectedIndex < 0 || TEMPLATES.length < 2) return
    const nextIdx = (selectedIndex + 1) % TEMPLATES.length
    openTemplate(TEMPLATES[nextIdx])
  }, [selectedIndex, openTemplate])

  return (
    <div className="page-shell">
      <Header totalCount={TEMPLATES.length} />

      <main>
        <Hero />

        <section className="templates-section" id="templates">
          <div className="section-toolbar">
            <div className="section-heading-group">
              <h2 className="section-title">Available Templates</h2>
              <span className="section-count">
                {filteredTemplates.length} of {TEMPLATES.length}
              </span>
            </div>

            <div className="toolbar-controls">
              <label className="search-box" aria-label="Search templates">
                <span className="search-box-icon">
                  <SearchIcon size={14} />
                </span>
                <input
                  type="search"
                  placeholder="Search styles…"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </label>

              <div className="view-toggle" role="group" aria-label="Template view mode">
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                >
                  <GridViewIcon size={13} />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                >
                  <ListViewIcon size={13} />
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>

          <TemplateGrid
            templates={filteredTemplates}
            viewMode={viewMode}
            onSelect={openTemplate}
            onResetSearch={() => setSearchQuery('')}
          />
        </section>
      </main>

      <Footer totalCount={TEMPLATES.length} />

      {selectedTemplate ? (
        <TemplateViewer
          templates={TEMPLATES}
          template={selectedTemplate}
          onSelectTemplate={openTemplate}
          onClose={closeViewer}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      ) : null}
    </div>
  )
}

export default App
