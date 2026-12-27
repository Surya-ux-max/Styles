import { useEffect, useRef, useState } from 'react'
import { TEMPLATE_COMPONENTS } from '../templates/index.js'
import { ArrowUpRightIcon } from './Icons.jsx'

const STAGE_WIDTH = 1120

export function TemplateCard({ template, onSelect }) {
  const viewportRef = useRef(null)
  const [scale, setScale] = useState(0.5)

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
      aria-label={`Open ${template.name} template preview`}
    >
      <div className="card-preview-viewport" ref={viewportRef}>
        <div
          className="card-preview-stage"
          style={{ transform: `scale(${scale})` }}
          aria-hidden="true"
        >
          {PreviewComponent ? <PreviewComponent /> : null}
        </div>
        <div className="card-preview-overlay" aria-hidden="true">
          <span className="card-open-tag">
            View live
            <ArrowUpRightIcon size={13} />
          </span>
        </div>
      </div>

      <div className="card-info">
        <div>
          <div className="card-top">
            <span className="card-index">NO. {template.index}</span>
            <span>{template.updated}</span>
          </div>
          <h3 className="card-title">{template.name}</h3>
          <p className="card-discipline">{template.discipline}</p>
          <p className="card-tagline">{template.tagline}</p>
        </div>

        <div className="card-meta">
          <div className="card-specs-row">
            <span>{template.typography}</span>
            <span className="swatch-row" aria-label="Color palette">
              {template.palette.map((color) => (
                <span
                  key={color}
                  className="swatch-sq"
                  style={{ backgroundColor: color }}
                />
              ))}
            </span>
          </div>

          <div className="card-action-line">
            <span>Inspect Template</span>
            <ArrowUpRightIcon size={15} />
          </div>
        </div>
      </div>
    </button>
  )
}
