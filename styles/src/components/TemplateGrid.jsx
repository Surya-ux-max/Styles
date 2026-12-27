import { TemplateCard } from './TemplateCard.jsx'

export function TemplateGrid({ templates, onSelect, onResetFilters }) {
  if (templates.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching templates</h3>
        <p>Try a different keyword or switch back to all categories.</p>
        <button type="button" className="btn-ghost" onClick={onResetFilters}>
          Show all templates
        </button>
      </div>
    )
  }

  return (
    <div className="template-grid">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
