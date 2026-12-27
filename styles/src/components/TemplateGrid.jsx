import { TemplateCard } from './TemplateCard.jsx'

export function TemplateGrid({ templates, onSelect }) {
  return (
    <div className="template-list">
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
