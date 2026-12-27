import { useEffect, useState } from 'react'
import { TEMPLATE_COMPONENTS } from '../templates/index.js'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DesktopIcon,
  MobileIcon,
  SlidersIcon,
  TabletIcon,
} from './Icons.jsx'

const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', Icon: DesktopIcon },
  { id: 'tablet', label: 'Tablet', Icon: TabletIcon },
  { id: 'mobile', label: 'Mobile', Icon: MobileIcon },
]

export function TemplateViewer({
  template,
  index,
  total,
  onClose,
  onPrevious,
  onNext,
}) {
  const [viewport, setViewport] = useState('desktop')
  const [showSpecs, setShowSpecs] = useState(true)
  const [copiedKey, setCopiedKey] = useState('')

  useEffect(() => {
    document.body.classList.add('viewer-open')

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onPrevious()
      } else if (event.key === 'ArrowRight') {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.classList.remove('viewer-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onPrevious, onNext])

  useEffect(() => {
    if (!copiedKey) return undefined
    const timer = window.setTimeout(() => setCopiedKey(''), 1600)
    return () => window.clearTimeout(timer)
  }, [copiedKey])

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
    } catch {
      setCopiedKey('')
    }
  }

  const PreviewComponent = TEMPLATE_COMPONENTS[template.id]

  return (
    <div
      className="viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${template.name} template preview`}
    >
      <div className="viewer-bar">
        <div className="viewer-left">
          <button type="button" className="viewer-back" onClick={onClose}>
            <ArrowLeftIcon size={15} />
            Back
          </button>
          <div className="viewer-title-wrap">
            <h2 className="viewer-title">{template.name}</h2>
            <span className="card-category">{template.category}</span>
          </div>
        </div>

        <div className="viewer-devices" role="group" aria-label="Preview viewport size">
          {VIEWPORTS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`device-btn ${viewport === id ? 'is-active' : ''}`}
              onClick={() => setViewport(id)}
              aria-pressed={viewport === id}
            >
              <Icon size={14} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="viewer-right">
          <span className="viewer-counter">
            {index + 1} / {total}
          </span>
          <div className="viewer-nav-group">
            <button
              type="button"
              className="viewer-step-btn"
              onClick={onPrevious}
              aria-label="Previous template"
            >
              <ArrowLeftIcon size={15} />
            </button>
            <button
              type="button"
              className="viewer-step-btn"
              onClick={onNext}
              aria-label="Next template"
            >
              <ArrowRightIcon size={15} />
            </button>
          </div>
          <button
            type="button"
            className={`viewer-icon-btn ${showSpecs ? 'is-active' : ''}`}
            onClick={() => setShowSpecs((open) => !open)}
            aria-pressed={showSpecs}
          >
            <SlidersIcon size={14} />
            <span>Specs</span>
          </button>
          <button
            type="button"
            className="viewer-step-btn"
            onClick={onClose}
            aria-label="Close preview"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      </div>

      <div className="viewer-body">
        <div className="viewer-stage">
          <div className={`viewer-frame is-${viewport}`}>
            <div className="viewer-browser-chrome">
              <div className="viewer-traffic" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>styles.local/{template.id}</span>
              <span>{viewport}</span>
            </div>
            <div className="viewer-canvas">
              {PreviewComponent ? <PreviewComponent /> : null}
            </div>
          </div>
        </div>

        {showSpecs ? (
          <aside className="viewer-specs" aria-label="Template specifications">
            <div className="spec-block">
              <h3>Overview</h3>
              <p>{template.description}</p>
            </div>

            <div className="spec-meta-list">
              <div className="spec-meta-card">
                <span>Sections</span>
                <strong>{template.sections} blocks</strong>
              </div>
              <div className="spec-meta-card">
                <span>Updated</span>
                <strong>{template.updated}</strong>
              </div>
            </div>

            <div className="spec-block">
              <h3>Typography</h3>
              <p>{template.typography}</p>
            </div>

            <div className="spec-block">
              <h3>Color Palette</h3>
              <div className="spec-palette">
                {template.palette.map((color) => {
                  const key = `color-${color}`
                  const isCopied = copiedKey === key
                  return (
                    <button
                      key={color}
                      type="button"
                      className="palette-row"
                      onClick={() => handleCopy(color, key)}
                    >
                      <span className="palette-swatch-info">
                        <span
                          className="palette-chip"
                          style={{ backgroundColor: color }}
                        />
                        {color}
                      </span>
                      {isCopied ? <CheckIcon size={14} /> : <CopyIcon size={13} />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="spec-block">
              <h3>Style Notes</h3>
              <ul className="spec-notes">
                {template.styleNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              className="copy-id-btn"
              onClick={() => handleCopy(template.id, 'id')}
            >
              {copiedKey === 'id' ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              {copiedKey === 'id' ? 'Template ID copied' : `Copy ID: ${template.id}`}
            </button>
          </aside>
        ) : null}
      </div>
    </div>
  )
}
