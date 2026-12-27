import './field.css'

export function FieldDocs() {
  return (
    <div className="fld-page">
      <header className="fld-top">
        <div className="fld-brand">
          <span>Field Notes Docs</span>
          <span className="fld-badge">v2.4</span>
        </div>
        <div className="fld-search">Search reference… Ctrl K</div>
      </header>

      <div className="fld-layout">
        <aside className="fld-sidebar" aria-label="Documentation navigation">
          <p className="fld-group-title">Getting Started</p>
          <ul className="fld-nav-list">
            <li className="is-active">Quickstart</li>
            <li>Installation</li>
            <li>Configuration</li>
          </ul>
          <p className="fld-group-title">Core API</p>
          <ul className="fld-nav-list">
            <li>Client Tokens</li>
            <li>Webhooks</li>
            <li>Rate Limits</li>
          </ul>
        </aside>

        <main className="fld-content">
          <span className="fld-crumb">Getting Started / Quickstart</span>
          <h1>Send your first event in under two minutes.</h1>
          <p className="fld-lead">
            Initialize the lightweight SDK with a project key and emit structured events from any server or browser runtime.
          </p>

          <div className="fld-callout">
            Tip: Use a read-scoped token in browser bundles and reserve secret keys for backend jobs.
          </div>

          <h2>1. Install and initialize</h2>
          <pre className="fld-code">
            <span className="tok-com">{'// lib/telemetry.js'}</span>
            {'\n'}
            {'import { createClient } from '}
            <span className="tok-str">&apos;@field/sdk&apos;</span>
            {'\n\n'}
            {'export const client = createClient({\n'}
            {'  '}
            <span className="tok-key">project</span>
            {': '}
            <span className="tok-str">&apos;prj_northstar&apos;</span>
            {',\n'}
            {'  '}
            <span className="tok-key">region</span>
            {': '}
            <span className="tok-str">&apos;eu-central&apos;</span>
            {'\n})'}
          </pre>

          <h2>2. Event options</h2>
          <table className="fld-table">
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>batchSize</code></td>
                <td>number</td>
                <td>25</td>
              </tr>
              <tr>
                <td><code>flushInterval</code></td>
                <td>number (ms)</td>
                <td>3000</td>
              </tr>
              <tr>
                <td><code>retry</code></td>
                <td>boolean</td>
                <td>true</td>
              </tr>
            </tbody>
          </table>
        </main>
      </div>
    </div>
  )
}
