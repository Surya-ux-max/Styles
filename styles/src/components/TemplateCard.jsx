import { useEffect, useRef, useState } from 'react'
import { TEMPLATE_COMPONENTS } from '../templates/index.js'
import { ArrowUpRightIcon, ExpandIcon } from './Icons.jsx'

const STAGE_WIDTH = 1200

function GridTemplateCard({ template, onSelect }) {
  const viewportRef = useRef(null)
  const [scale, setScale] = useState(0.32)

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
      aria-label={`Open ${template.name} template`}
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
          <span className="card-open-pill">
            <ExpandIcon size={13} />
            Explore live
          </span>
        </div>
      </div>

      <div className="card-body">
        <div className="card-top">
          <div className="card-name-group">
            <span className="card-index">{template.index}</span>
            <h3 className="card-title">{template.name}</h3>
          </div>
          <ArrowUpRightIcon size={16} />
        </div>

        <p className="card-sub">{template.tagline}</p>

        <div className="card-foot">
          <span>{template.discipline}</span>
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

function ListTemplateRow({ template, onSelect }) {
  return (
    <button
      type="button"
      className="template-row"
      onClick={() => onSelect(template)}
      aria-label={`View ${template.name} template`}
    >
      <div className="template-row-main">
        <span className="template-row-index">{template.index}</span>
        <div className="template-row-text">
          <h3 className="template-row-name">{template.name}</h3>
          <p className="template-row-sub">{template.discipline}</p>
        </div>
      </div>

      <div className="template-row-right">
        <span className="swatch-row" aria-label="Color palette">
          {template.palette.map((color) => (
            <span
              key={color}
              className="swatch-dot"
              style={{ backgroundColor: color }}
            />
          ))}
        </span>

        <span className="template-row-action">
          <span>View</span>
          <ArrowUpRightIcon size={15} />
        </span>
      </div>
    </button>
  )
}

export function TemplateCard({ template, viewMode, onSelect }) {
  if (viewMode === 'list') {
    return <ListTemplateRow template={template} onSelect={onSelect} />
  }
  return <GridTemplateCard template={template} onSelect={onSelect} />
}
