import { useRef, useState } from 'react'

const WORKSPACES = [
  {
    name: 'Kestrel AI',
    bg: 'radial-gradient(circle at 20% 25%, #374151, #09090b 70%)',
    dot: '#111827',
    favorites: ['Eval reviews', 'Capacity plan', 'Safety queue', 'Model tracker'],
    agents: ['Policy triage', 'Regression watch', 'Card drafter'],
  },
  {
    name: 'Studio 24',
    bg: 'radial-gradient(circle at 30% 30%, #f97316, #7c2d12 72%)',
    dot: '#ea580c',
    favorites: ['Partnerships', 'Cut feedback', 'Campaign cal', 'Production hub'],
    agents: ['Location scout', 'Press notes', 'Asset logger'],
  },
  {
    name: 'Prism Grid',
    bg: 'linear-gradient(135deg, #6d28d9 0%, #c026d3 55%, #1e1b4b 100%)',
    dot: '#9333ea',
    favorites: ['Plugin queue', 'License health', 'Design system', 'Launch plan'],
    agents: ['Release writer', 'Token auditor', 'Triage helper'],
  },
  {
    name: 'Olive Ops',
    bg: 'radial-gradient(circle at 75% 25%, #bef264, #4d7c0f 70%)',
    dot: '#65a30d',
    favorites: ['GTM playbook', 'Product specs', 'Finance desk', 'Customer ops'],
    agents: ['Q&A oracle', 'Feedback miner', 'Enablement bot'],
  },
  {
    name: 'Cloud Docs',
    bg: 'linear-gradient(155deg, #94a3b8 0%, #475569 52%, #1e293b 100%)',
    dot: '#475569',
    favorites: ['Seat tracker', 'Routing board', 'Release notes', 'API roadmap'],
    agents: ['Docs drift', 'Forum digest', 'Repro builder'],
  },
  {
    name: 'Pressroom',
    bg: 'radial-gradient(circle at 25% 75%, #fbbf24, #78350f 75%)',
    dot: '#d97706',
    favorites: ['Writer guide', 'Churn monitor', 'Growth plan', 'Issue queue'],
    agents: ['Editorial pass', 'Reader survey', 'Brief synth'],
  },
]

export function SlateShowcaseDeck() {
  const railRef = useRef(null)
  const [pickedName, setPickedName] = useState(WORKSPACES[0].name)
  const picked = WORKSPACES.find((w) => w.name === pickedName) ?? WORKSPACES[0]

  const scrollRail = (direction) => {
    const node = railRef.current
    if (!node) return
    node.scrollBy({ left: direction * 300, behavior: 'smooth' })
  }

  return (
    <section className="slt-sec-wide" aria-label="Workspace showcase">
      <div className="slt-deck-head">
        <h2 className="slt-deck-title">
          The smartest teams already
          <br />
          work this way.
        </h2>
        <button type="button" className="slt-pill-black">
          How they work
        </button>
      </div>

      <div className="slt-deck-frame">
        <div className="slt-deck-scroll" ref={railRef}>
          {WORKSPACES.map((team) => {
            const isPicked = team.name === pickedName
            return (
              <button
                type="button"
                className={`slt-team-card ${isPicked ? 'is-picked' : ''}`}
                key={team.name}
                style={{ background: team.bg }}
                onClick={() => setPickedName(team.name)}
                aria-pressed={isPicked}
              >
                <div className="slt-team-brand">{team.name}</div>
                <div className="slt-mini-sidebar">
                  <div className="slt-ms-search">Search or ask</div>

                  <div className="slt-ms-group">
                    <span className="slt-ms-heading">Favorites</span>
                    {team.favorites.map((item) => (
                      <span className="slt-ms-row" key={item}>
                        <span
                          className="slt-ms-dot"
                          style={{ backgroundColor: team.dot }}
                        />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="slt-ms-group">
                    <span className="slt-ms-heading">Agents</span>
                    {team.agents.map((item) => (
                      <span className="slt-ms-row" key={item}>
                        <span
                          className="slt-ms-dot"
                          style={{ backgroundColor: '#a8a29e' }}
                        />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="slt-deck-bar">
        <span className="slt-deck-picked" role="status" aria-live="polite">
          Selected: <strong>{picked.name}</strong> · {picked.favorites.length} favorites · {picked.agents.length} agents
        </span>

        <div className="slt-deck-arrows" style={{ marginTop: 0 }}>
          <button
            type="button"
            className="slt-arrow-btn"
            onClick={() => scrollRail(-1)}
            aria-label="Scroll workspaces left"
          >
            ←
          </button>
          <button
            type="button"
            className="slt-arrow-btn"
            onClick={() => scrollRail(1)}
            aria-label="Scroll workspaces right"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
