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
  TabletIcon,
} from './Icons.jsx'

const VIEWPORTS = [
  { id: 'full', label: 'Full', Icon: DesktopIcon },
  { id: 'tablet', label: 'Tablet', Icon: TabletIcon },
  { id: 'mobile', label: 'Mobile', Icon: MobileIcon },
]

export function TemplateViewer({
  templates,
  template,
  onSelectTemplate,
  onClose,
  onPrevious,
  onNext,
}) {
  const [viewport, setViewport] = useState('full')
  const [showSpecs, setShowSpecs] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')

  const total = templates.length

  useEffect(() => {
    document.body.classList.add('viewer-open')

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (total > 1 && event.key === 'ArrowLeft') {
        onPrevious()
      } else if (total > 1 && event.key === 'ArrowRight') {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.classList.remove('viewer-open')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onPrevious, onNext, total])

  useEffect(() => {
    if (!copiedKey) return undefined
    const timer = window.setTimeout(() => setCopiedKey(''), 1500)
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
            <ArrowLeftIcon size={14} />
            Back
          </button>
        </div>

        <nav className="viewer-switcher" aria-label="Switch template">
          {templates.map((item) => {
            const isActive = item.id === template.id
            return (
              <button
                key={item.id}
                type="button"
                className={`switcher-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectTemplate(item)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="switcher-tab-idx">{item.index}</span>
                <span>{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="viewer-right">
          <div className="viewer-devices" role="group" aria-label="Viewport width">
            {VIEWPORTS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`device-btn ${viewport === id ? 'is-active' : ''}`}
                onClick={() => setViewport(id)}
                aria-pressed={viewport === id}
                title={`${label} viewport`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {total > 1 ? (
            <>
              <button
                type="button"
                className="viewer-step-btn"
                onClick={onPrevious}
                aria-label="Previous template"
                title="Previous template (←)"
              >
                <ArrowLeftIcon size={14} />
              </button>
              <button
                type="button"
                className="viewer-step-btn"
                onClick={onNext}
                aria-label="Next template"
                title="Next template (→)"
              >
                <ArrowRightIcon size={14} />
              </button>
            </>
          ) : null}

          <button
            type="button"
            className={`viewer-toggle-btn ${showSpecs ? 'is-active' : ''}`}
            onClick={() => setShowSpecs((open) => !open)}
            aria-pressed={showSpecs}
          >
            Specs
          </button>

          <button
            type="button"
            className="viewer-step-btn"
            onClick={onClose}
            aria-label="Close preview"
            title="Close (Esc)"
          >
            <CloseIcon size={14} />
          </button>
        </div>
      </div>

      <div className="viewer-body">
        <div className={`viewer-stage ${viewport !== 'full' ? 'is-framed' : ''}`}>
          <div className={`viewer-frame is-${viewport}`}>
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

            <div className="spec-kv">
              <div className="spec-kv-cell">
                <span>Grid</span>
                <strong>{template.grid}</strong>
              </div>
              <div className="spec-kv-cell">
                <span>Year</span>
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
                      {isCopied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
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
              <span>{copiedKey === 'id' ? 'Copied' : template.id}</span>
              {copiedKey === 'id' ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            </button>
          </aside>
        ) : null}
      </div>
    </div>
  )
}
