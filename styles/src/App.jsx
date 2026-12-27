import { useCallback, useEffect, useMemo, useState } from 'react'
import { TEMPLATES } from './data/templates.js'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { TemplateGrid } from './components/TemplateGrid.jsx'
import { TemplateViewer } from './components/TemplateViewer.jsx'
import { Principles } from './components/Principles.jsx'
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

  const countLabel = String(TEMPLATES.length).padStart(2, '0')

  return (
    <>
      <Header totalCount={TEMPLATES.length} />

      <main>
        <Hero
          totalCount={TEMPLATES.length}
          onOpenFirst={() => openTemplate(TEMPLATES[0])}
        />

        <section className="index-section" id="index">
          <div className="index-inner">
            <div className="section-bar">
              <span className="section-label">Available Templates</span>
              <span className="section-count">
                {countLabel} {TEMPLATES.length === 1 ? 'Entry' : 'Entries'}
              </span>
            </div>

            <TemplateGrid
              templates={TEMPLATES}
              onSelect={openTemplate}
            />
          </div>
        </section>

        <Principles />
      </main>

      <Footer totalCount={TEMPLATES.length} />

      {selectedTemplate ? (
        <TemplateViewer
          template={selectedTemplate}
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
