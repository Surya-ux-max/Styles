import { useEffect, useRef, useState } from 'react'
import { TEMPLATE_COMPONENTS } from '../templates/index.js'
import { ArrowUpRightIcon, EyeIcon } from './Icons.jsx'

const STAGE_WIDTH = 1120

export function TemplateCard({ template, onSelect }) {
  const viewportRef = useRef(null)
  const [scale, setScale] = useState(0.45)

  useEffect(() => {
    const node = viewportRef.current
    if (!node) return undefined

    const updateScale = () => {
      const width = node.getBoundingClientRect().width
      if (width > 0) {
        setScale(width / STAGE_WIDTH)
      }
    }

    updateScale()
    const observer = new ResizeObserver(updateScale)
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  const PreviewComponent = TEMPLATE_COMPONENTS[template.id]

  return (
    <button
      type="button"
      className="template-card"
      onClick={() => onSelect(template)}
      aria-label={`Preview ${template.name} template`}
    >
      <div
        className="card-preview-viewport"
        ref={viewportRef}
        style={{ background: template.accentBg }}
      >
        <div
          className="card-preview-stage"
          style={{ transform: `scale(${scale})` }}
          aria-hidden="true"
        >
          {PreviewComponent ? <PreviewComponent /> : null}
        </div>
        <div className="card-preview-overlay" aria-hidden="true">
          <span className="card-open-badge">
            <EyeIcon size={14} />
            View template
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="card-head">
          <div className="card-title-group">
            <h3 className="card-title">{template.name}</h3>
            <span className="card-category">{template.category}</span>
          </div>
          <span className="card-arrow">
            <ArrowUpRightIcon size={17} />
          </span>
        </div>

        <p className="card-tagline">{template.tagline}</p>

        <div className="card-foot">
          <span>{template.typography}</span>
          <span className="swatch-row" aria-label="Color palette">
            {template.palette.map((color) => (
              <span
                key={color}
                className="swatch-dot"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
        </div>
      </div>
    </button>
  )
}
