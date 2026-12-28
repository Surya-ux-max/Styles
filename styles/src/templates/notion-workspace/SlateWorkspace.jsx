import { useState } from 'react'
import { SlateSections } from './sections/SlateSections.jsx'
import {
  DocLineIcon,
  HomeLineIcon,
  MapLineIcon,
  SlateLogoMark,
  SparkMiniIcon,
} from './SlateIcons.jsx'
import './styles/slate.css'

const DOC_PAGES = [
  {
    id: 'home',
    icon: '⌂',
    label: 'Scaling plans',
    crumb: 'Company Wiki / Q4 Goals',
    coverClass: '',
    title: 'Scaling your ambitions',
    summary:
      'Align product, design, and engineering around one calm brief that both teammates and AI agents reference.',
    tasks: [
      { id: 't1', text: 'Finalize Q4 guiding principles' },
      { id: 't2', text: 'Link engineering milestones to roadmap' },
      { id: 't3', text: 'Publish launch checklist for review' },
    ],
    prompt: 'Summarize our Q4 guiding principles across Engineering, Product, and Design.',
    reply: 'Drafted a 3-section brief pulling active specs and launch dependencies.',
  },
  {
    id: 'roadmap',
    icon: '◈',
    label: 'Product roadmap',
    crumb: 'Teamspace / Roadmap',
    coverClass: 'is-roadmap',
    title: '2027 Product Roadmap',
    summary:
      'Living index of upcoming bets, owner notes, and verified target windows synced directly from standups.',
    tasks: [
      { id: 'r1', text: 'Ship block-level comments v2' },
      { id: 'r2', text: 'Open agent SDK beta to teams' },
      { id: 'r3', text: 'Optimize offline desktop sync' },
    ],
    prompt: 'List every milestone currently marked ready for customer beta.',
    reply: '2 milestones ready: Block Comments v2 and Agent SDK Beta (zero blockers).',
  },
  {
    id: 'notes',
    icon: '✎',
    label: 'Weekly notes',
    crumb: 'Meetings / Leadership',
    coverClass: 'is-notes',
    title: 'Weekly Team Sync',
    summary:
      'Concise decisions, open questions, and next owners captured cleanly so nothing gets buried in chat.',
    tasks: [
      { id: 'n1', text: 'Share updated hiring rubric' },
      { id: 'n2', text: 'Approve customer handbook refresh' },
      { id: 'n3', text: 'Confirm Q1 offsite schedule' },
    ],
    prompt: 'Extract action items and assign owners from today’s sync notes.',
    reply: 'Captured action items with due dates and linked the hiring rubric doc.',
  },
]

const TRUST = ['Kestrel', 'Northstar', 'Verve', 'Linearity', 'Mono Press']
const FOOTER_COLS = [
  { heading: 'Product', links: ['Docs & Wikis', 'Projects', 'Slate AI', 'Enterprise'] },
  { heading: 'Solutions', links: ['Product Teams', 'Engineering', 'Design Ops', 'Startups'] },
  { heading: 'Resources', links: ['Templates', 'Guides', 'API Reference', 'Community'] },
  { heading: 'Company', links: ['About', 'Careers', 'Security', 'Contact'] },
]

export function SlateWorkspace() {
  const [pageId, setPageId] = useState('home')
  const [customTasks, setCustomTasks] = useState({})
  const [draftTask, setDraftTask] = useState('')
  const [checkedMap, setCheckedMap] = useState({
    t1: true,
    r1: true,
    r2: true,
    n2: true,
  })

  const activePage = DOC_PAGES.find((p) => p.id === pageId) ?? DOC_PAGES[0]
  const pageTasks = [...activePage.tasks, ...(customTasks[pageId] ?? [])]
  const doneCount = pageTasks.filter((t) => checkedMap[t.id]).length

  const toggleTask = (taskId) => {
    setCheckedMap((prev) => ({ ...prev, [taskId]: !prev[taskId] }))
  }

  const handleAddTask = (event) => {
    event.preventDefault()
    const text = draftTask.trim()
    if (!text) return
    const id = `${pageId}-custom-${Date.now()}`
    setCustomTasks((prev) => ({
      ...prev,
      [pageId]: [...(prev[pageId] ?? []), { id, text }],
    }))
    setDraftTask('')
  }

  return (
    <div className="slt-page">
      <header className="slt-nav">
        <nav className="slt-nav-left" aria-label="Primary links">
          <span className="slt-nav-link">Product</span>
          <span className="slt-nav-link">Workflows</span>
          <span className="slt-nav-link">Enterprise</span>
          <span className="slt-nav-link">Resources</span>
        </nav>

        <div className="slt-logo-center" aria-label="Slate">
          <SlateLogoMark size={30} />
        </div>

        <div className="slt-nav-right">
          <span className="slt-nav-link">Pricing</span>
          <span className="slt-nav-link">Request demo</span>
          <button type="button" className="slt-pill-black">Try Slate</button>
        </div>
      </header>

      <section className="slt-hero">
        <h1 className="slt-hero-title">
          A{' '}
          <span className="slt-hand-underline">
            shared brain
            <svg viewBox="0 0 280 18" fill="none" aria-hidden="true">
              <path
                d="M4 12C68 3 196 2 276 11"
                stroke="#2383E2"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.72"
              />
            </svg>
          </span>{' '}
          for your team and agents.
        </h1>

        <p className="slt-hero-sub">
          Slate turns your team&apos;s knowledge into the structured context your AI is missing.
        </p>

        <div className="slt-hero-cta">
          <button type="button" className="slt-pill-black">Get Slate free</button>
          <button type="button" className="slt-pill-stone">Request a demo</button>
        </div>

        <div className="slt-stage-frame">
          <div className="slt-window-pair">
            <div className="slt-app-window">
              <aside className="slt-sidebar" aria-label="Workspace pages">
                <div className="slt-win-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="slt-search-pill">Search or ask</div>

                <span className="slt-side-label">Documents</span>
                {DOC_PAGES.map((page, idx) => {
                  const Icon = idx === 0 ? HomeLineIcon : idx === 1 ? MapLineIcon : DocLineIcon
                  return (
                    <button
                      key={page.id}
                      type="button"
                      className={`slt-side-btn ${page.id === pageId ? 'is-active' : ''}`}
                      onClick={() => setPageId(page.id)}
                    >
                      <Icon size={13} />
                      <span>{page.label}</span>
                    </button>
                  )
                })}
              </aside>

              <div className="slt-doc-area">
                <div className="slt-doc-top">
                  <span>{activePage.crumb}</span>
                  <div className="slt-avatars" aria-label="Active collaborators">
                    <span className="slt-avatar" style={{ background: '#2563eb' }}>M</span>
                    <span className="slt-avatar" style={{ background: '#d97706' }}>A</span>
                    <span className="slt-avatar" style={{ background: '#059669' }}>K</span>
                  </div>
                </div>
                <div className={`slt-doc-cover ${activePage.coverClass}`} aria-hidden="true" />
                <div className="slt-doc-content">
                  <div className="slt-doc-icon-badge" aria-hidden="true">
                    {activePage.icon}
                  </div>
                  <h3>{activePage.title}</h3>
                  <p>{activePage.summary}</p>
                  <div className="slt-check-list">
                    {pageTasks.map((task) => {
                      const isDone = Boolean(checkedMap[task.id])
                      return (
                        <button
                          key={task.id}
                          type="button"
                          className={`slt-check-row ${isDone ? 'is-done' : ''}`}
                          onClick={() => toggleTask(task.id)}
                        >
                          <span className="slt-check-box" aria-hidden="true">
                            {isDone ? '✓' : ''}
                          </span>
                          <span>{task.text}</span>
                        </button>
                      )
                    })}
                  </div>

                  <form className="slt-add-task" onSubmit={handleAddTask}>
                    <input
                      type="text"
                      placeholder="+ Add a block task…"
                      value={draftTask}
                      onChange={(event) => setDraftTask(event.target.value)}
                      aria-label="Add a checklist item"
                    />
                    <button type="submit">Add</button>
                  </form>
                </div>
              </div>
            </div>

            <div className="slt-agent-window">
              <div className="slt-agent-bar">
                <div className="slt-agent-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <SparkMiniIcon size={12} />
                  Slate Agent
                </span>
                <span style={{ width: '24px' }} />
              </div>

              <div className="slt-agent-body">
                <div className="slt-prompt-bubble">{activePage.prompt}</div>
                <div className="slt-agent-reply">
                  <strong>
                    Synced · {doneCount}/{pageTasks.length} completed
                  </strong>
                  {activePage.reply}
                </div>
                <div className="slt-prompt-chips">
                  {DOC_PAGES.map((page) => (
                    <button
                      key={page.id}
                      type="button"
                      className={`slt-prompt-chip ${page.id === pageId ? 'is-active' : ''}`}
                      onClick={() => setPageId(page.id)}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="slt-trust">
        <span className="slt-trust-label">Trusted by teams at</span>
        {TRUST.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>

      <SlateSections />

      <footer className="slt-foot">
        <div className="slt-foot-grid">
          <div className="slt-foot-brand">
            <SlateLogoMark size={28} />
            <span>The calm modular workspace for docs, wikis, and team agents.</span>
          </div>
          {FOOTER_COLS.map((col) => (
            <div className="slt-foot-col" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="slt-foot-inner">
          <span>Slate Workspace · Notion-Inspired Theme</span>
          <span>Paper White · Warm Stone · Charcoal Ink</span>
        </div>
      </footer>
    </div>
  )
}
