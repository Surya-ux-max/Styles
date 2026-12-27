import { useCallback, useEffect, useMemo, useState } from 'react'
import { CATEGORIES, TEMPLATES } from './data/templates.js'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { TemplateFilter } from './components/TemplateFilter.jsx'
import { TemplateGrid } from './components/TemplateGrid.jsx'
import { TemplateViewer } from './components/TemplateViewer.jsx'
import { HowItWorks } from './components/HowItWorks.jsx'
import { Footer } from './components/Footer.jsx'
import './styles/landing.css'
import './styles/viewer.css'

function readTemplateIdFromHash() {
  const hash = window.location.hash
  if (!hash.startsWith('#template=')) return null
  const id = decodeURIComponent(hash.slice('#template='.length))
  return TEMPLATES.some((item) => item.id === id) ? id : null
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState(() => readTemplateIdFromHash())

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
    const query = searchQuery.trim().toLowerCase()
    return TEMPLATES.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      if (!matchesCategory) return false
      if (!query) return true
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.typography.toLowerCase().includes(query)
      )
    })
  }, [activeCategory, searchQuery])

  const selectedIndex = useMemo(
    () => TEMPLATES.findIndex((item) => item.id === selectedId),
    [selectedId],
  )
  const selectedTemplate = selectedIndex >= 0 ? TEMPLATES[selectedIndex] : null

  const handlePrevious = useCallback(() => {
    if (selectedIndex < 0) return
    const nextIdx = (selectedIndex - 1 + TEMPLATES.length) % TEMPLATES.length
    openTemplate(TEMPLATES[nextIdx])
  }, [selectedIndex, openTemplate])

  const handleNext = useCallback(() => {
    if (selectedIndex < 0) return
    const nextIdx = (selectedIndex + 1) % TEMPLATES.length
    openTemplate(TEMPLATES[nextIdx])
  }, [selectedIndex, openTemplate])

  const handleResetFilters = () => {
    setActiveCategory('All')
    setSearchQuery('')
  }

  const hasFilters = activeCategory !== 'All' || searchQuery.trim().length > 0

  return (
    <>
      <Header totalCount={TEMPLATES.length} />

      <main>
        <Hero
          totalCount={TEMPLATES.length}
          onPreviewFeatured={() => openTemplate(TEMPLATES[0])}
        />

        <section className="gallery-section" id="templates">
          <TemplateFilter
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <div className="results-meta">
            <span>
              Showing {filteredTemplates.length} of {TEMPLATES.length} templates
            </span>
            {hasFilters ? (
              <button
                type="button"
                className="reset-link"
                onClick={handleResetFilters}
              >
                Reset filters
              </button>
            ) : null}
          </div>

          <TemplateGrid
            templates={filteredTemplates}
            onSelect={openTemplate}
            onResetFilters={handleResetFilters}
          />
        </section>

        <HowItWorks />
      </main>

      <Footer totalCount={TEMPLATES.length} />

      {selectedTemplate ? (
        <TemplateViewer
          template={selectedTemplate}
          index={selectedIndex}
          total={TEMPLATES.length}
          onClose={closeViewer}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      ) : null}
    </>
  )
}

export default App
