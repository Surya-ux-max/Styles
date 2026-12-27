const PRINCIPLES = [
  {
    num: '01',
    title: 'Grid Discipline',
    text: 'Elements lock to a 12-column structure divided by crisp 1px rules.',
  },
  {
    num: '02',
    title: 'Typographic Scale',
    text: 'Flush-left neo-grotesque display type balanced with monospace metadata.',
  },
  {
    num: '03',
    title: 'Signal Accent',
    text: 'Neutral white and carbon black canvas interrupted only by #E10600.',
  },
  {
    num: '04',
    title: 'Zero Ornament',
    text: 'No rounded corners, no drop shadows, and no decorative filler.',
  },
]

export function Principles() {
  return (
    <section className="principles-section" id="principles" aria-label="Swiss design principles">
      <div className="principles-inner">
        {PRINCIPLES.map((item) => (
          <div className="principle-cell" key={item.num}>
            <span className="principle-num">{item.num}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
