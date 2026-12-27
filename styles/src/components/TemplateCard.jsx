import { ArrowUpRightIcon } from './Icons.jsx'

export function TemplateCard({ template, onSelect }) {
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
