import { useRef, useState } from 'react'

const WORKSPACES = [
  {
    name: 'Kestrel AI',
    themeClass: 'is-cosmos',
    accent: '#27272a',
    agentTint: '#3f3f46',
    favorites: [
      'Preparedness reviews',
      'Compute capacity plan',
      'Safety review queue',
      'Evaluation results',
      'Model launch tracker',
    ],
    agents: [
      'Usage policy triage',
      'Eval regression watch',
      'System card drafter',
      'Research synthesis',
    ],
    teamspaces: ['Safety Desk', 'Infra Core'],
  },
  {
    name: 'Studio 24',
    themeClass: 'is-terracotta',
    accent: '#c2410c',
    agentTint: '#ea580c',
    favorites: [
      'Marketing partnerships',
      'Edit feedback tracker',
      'Campaign calendar',
      'Development notes',
      'Locations & permits',
    ],
    agents: [
      'Production brief bot',
      'Cut notes summarizer',
      'Press asset logger',
    ],
    teamspaces: ['Company OS', 'Studio HQ'],
  },
  {
    name: 'Prism Grid',
    themeClass: 'is-prism',
    accent: '#7c3aed',
    agentTint: '#9333ea',
    favorites: [
      'Plugin review queue',
      'Seat & license health',
      'Launch calendar',
      'Product roadmap',
      'Design system',
    ],
    agents: [
      'Config session scout',
      'Release notes writer',
      'Component audit bot',
      'Feedback triage',
    ],
    teamspaces: ['Design Ops', 'Tokens Lab'],
  },
  {
    name: 'Olive Ops',
    themeClass: 'is-olive',
    accent: '#4d7c0f',
    agentTint: '#65a30d',
    favorites: [
      'GTM OS playbook',
      'Product & engineering',
      'Finance & risk',
      'Customer success',
    ],
    agents: [
      'Advocacy miner',
      'Product Q&A oracle',
      'Referral assistant',
      'Enablement helper',
    ],
    teamspaces: ['Operations', 'Revenue Desk'],
  },
  {
    name: 'Cloud Docs',
    themeClass: 'is-slate',
    accent: '#334155',
    agentTint: '#2563eb',
    favorites: [
      'Enterprise seat tracker',
      'Agent quality evals',
      'Model routing board',
      'Release notes',
      'Engineering roadmap',
    ],
    agents: [
      'Docs drift checker',
      'Forum signal digest',
      'Bug repro builder',
      'Issue triage',
    ],
    teamspaces: ['API Docs', 'Core SDK'],
  },
  {
    name: 'Pressroom',
    themeClass: 'is-bronze',
    accent: '#b45309',
    agentTint: '#d97706',
    favorites: [
      'Recommendations',
      'Writer onboarding',
      'Churn & retention',
      'Creator growth plan',
      'Subscriber survey',
    ],
    agents: [
      'Editorial copy pass',
      'Reader digest bot',
      'Issue brief synth',
    ],
    teamspaces: ['Editorial', 'Growth'],
  },
]

export function SlateShowcaseDeck() {
  const railRef = useRef(null)
  const [pickedName, setPickedName] = useState(WORKSPACES[2].name)
  const picked = WORKSPACES.find((w) => w.name === pickedName) ?? WORKSPACES[0]

  const scrollRail = (direction) => {
    const node = railRef.current
    if (!node) return
    node.scrollBy({ left: direction * 280, behavior: 'smooth' })
  }

  return (
    <section className="slt-sec-wide" aria-label="Workspace showcase">
      <div className="slt-deck-head">
        <h2 className="slt-deck-title">
          The smartest teams already work this way.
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
                className={`slt-team-card ${team.themeClass} ${isPicked ? 'is-picked' : ''}`}
                key={team.name}
                onClick={() => setPickedName(team.name)}
                aria-pressed={isPicked}
              >
                <div className="slt-team-brand">
                  <span>{team.name}</span>
                  <span className="slt-team-brand-dot" aria-hidden="true" />
                </div>

                <div className="slt-mini-sidebar">
                  <div className="slt-ms-chrome" aria-hidden="true">
                    <div className="slt-ms-win-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="slt-ms-win-icons">▥</span>
                    <span className="slt-ms-win-inbox">⌸</span>
                  </div>

                  <div className="slt-ms-search">Search or ask</div>

                  <div className="slt-ms-home-row" aria-hidden="true">
                    <span className="slt-ms-home-pill">⌂ Home</span>
                    <span className="slt-ms-quick-glyphs">◔ ▤ ◇</span>
                  </div>

                  <div className="slt-ms-group">
                    <span className="slt-ms-heading">Favorites</span>
                    {team.favorites.map((item) => (
                      <span className="slt-ms-row" key={item}>
                        <span
                          className="slt-ms-dot"
                          style={{ backgroundColor: team.accent }}
                        />
                        <span className="slt-ms-label">{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="slt-ms-group">
                    <span className="slt-ms-heading">Agents</span>
                    {team.agents.map((item) => (
                      <span className="slt-ms-row" key={item}>
                        <span
                          className="slt-ms-agent-dot"
                          style={{ backgroundColor: `${team.agentTint}22`, color: team.agentTint }}
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                        <span className="slt-ms-label">{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="slt-ms-group">
                    <span className="slt-ms-heading">Teamspaces</span>
                    {team.teamspaces.map((item) => (
                      <span className="slt-ms-row" key={item}>
                        <span className="slt-ms-dot is-muted" />
                        <span className="slt-ms-label">{item}</span>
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
          Active: <strong>{picked.name}</strong> · {picked.favorites.length} favorites · {picked.agents.length} agents
        </span>

        <div className="slt-deck-arrows">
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
