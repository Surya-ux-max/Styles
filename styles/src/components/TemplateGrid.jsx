import { TemplateCard } from './TemplateCard.jsx'

export function TemplateGrid({ templates, viewMode, onSelect, onResetSearch }) {
  if (templates.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching templates</h3>
        <p>Try searching by style name, mood, or layout type.</p>
        <button type="button" className="btn-reset" onClick={onResetSearch}>
          Clear search
        </button>
      </div>
    )
  }

  return (
    <div className={viewMode === 'list' ? 'template-list' : 'template-grid'}>
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          viewMode={viewMode}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
