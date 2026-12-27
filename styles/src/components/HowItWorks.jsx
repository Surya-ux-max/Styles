const STEPS = [
  {
    num: '01',
    title: 'Browse live thumbnails',
    text: 'Every card renders the real template layout scaled down, so you see actual typography and spacing before clicking.',
  },
  {
    num: '02',
    title: 'Filter by use case',
    text: 'Narrow down templates across SaaS, Portfolio, Editorial, Commerce, Docs, and Launch pages with instant search.',
  },
  {
    num: '03',
    title: 'Inspect across viewports',
    text: 'Click any template to open a full-screen viewer with Desktop, Tablet, and Mobile toggles plus copyable color tokens.',
  },
]

export function HowItWorks() {
  return (
    <section className="how-section" id="details">
      <div className="how-inner">
        {STEPS.map((step) => (
          <div className="how-step" key={step.num}>
            <span className="how-step-num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
