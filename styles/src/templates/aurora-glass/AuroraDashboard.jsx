import { useState } from 'react'
import { CheckBubbleIcon } from './AuroraIcons.jsx'

const AGENTS = [
  {
    id: 'tutor',
    label: 'Tutor',
    metricA: { label: 'Mastery score', value: '92%' },
    metricB: { label: 'Active streaks', value: '14 days' },
    progressLabel: 'Linear Algebra module',
    progress: '84%',
    note: 'Tutor synthesized 3 visual practice prompts based on your last quiz.',
    chipTitle: 'Quiz summary ready',
    chipSub: '12 key concepts distilled',
  },
  {
    id: 'planner',
    label: 'Planner',
    metricA: { label: 'Tasks queued', value: '09' },
    metricB: { label: 'Focus blocks', value: '4.5 hrs' },
    progressLabel: 'Weekly sprint pacing',
    progress: '71%',
    note: 'Planner shifted Friday review to Thursday morning to balance load.',
    chipTitle: 'Calendar rebalanced',
    chipSub: 'All study groups notified',
  },
  {
    id: 'reviewer',
    label: 'Reviewer',
    metricA: { label: 'Drafts scored', value: '18' },
    metricB: { label: 'Avg. clarity', value: '9.4/10' },
    progressLabel: 'Capstone brief review',
    progress: '96%',
    note: 'Reviewer highlighted two citations and tightened the executive summary.',
    chipTitle: 'Report verified',
    chipSub: 'Ready to share with team',
  },
]

export function AuroraDashboard() {
  const [agentId, setAgentId] = useState('tutor')
  const agent = AGENTS.find((item) => item.id === agentId) ?? AGENTS[0]

  return (
    <div className="aur-dash-stage">
      <div className="aur-dash-orb" aria-hidden="true" />

      <div className="aur-dash">
        <div className="aur-dash-top">
          <div className="aur-dash-greeting">
            <strong>Good morning, Maya</strong>
            <span>3 agents assisting your workspace</span>
          </div>
          <span className="aur-dash-live">● Live</span>
        </div>

        <div className="aur-agent-tabs" role="tablist" aria-label="Active workspace agent">
          {AGENTS.map((item) => {
            const isActive = item.id === agentId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`aur-agent-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setAgentId(item.id)}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="aur-dash-body">
          <div className="aur-dash-metric-row">
            <div className="aur-dash-mini">
              <span>{agent.metricA.label}</span>
              <strong>{agent.metricA.value}</strong>
            </div>
            <div className="aur-dash-mini">
              <span>{agent.metricB.label}</span>
              <strong>{agent.metricB.value}</strong>
            </div>
          </div>

          <div className="aur-dash-progress">
            <div className="aur-prog-head">
              <span>{agent.progressLabel}</span>
              <span>{agent.progress}</span>
            </div>
            <div className="aur-prog-track">
              <div className="aur-prog-fill" style={{ width: agent.progress }} />
            </div>
            <p className="aur-dash-note">{agent.note}</p>
          </div>
        </div>
      </div>

      <div className="aur-float-chip">
        <span className="aur-float-icon" aria-hidden="true">
          <CheckBubbleIcon size={14} />
        </span>
        <div>
          <strong>{agent.chipTitle}</strong>
          <span>{agent.chipSub}</span>
        </div>
      </div>
    </div>
  )
}
