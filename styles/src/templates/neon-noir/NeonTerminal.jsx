import { useEffect, useState } from 'react'
import { PlaySmallIcon } from './NeonIcons.jsx'

const PRESETS = [
  {
    id: 'deploy',
    label: 'deploy',
    command: 'noctis deploy --edge --region auto',
    lines: [
      { text: '→ Packaging runtime bundle (412 kB gzip)…', tone: '' },
      { text: '→ Warming 14 edge PoPs across EU, US, APAC', tone: '' },
      { text: '✓ TLS 1.3 handshake verified (11ms)', tone: 'is-accent' },
      { text: '✓ Live at https://core.noctis.run', tone: 'is-ok' },
    ],
  },
  {
    id: 'trace',
    label: 'trace',
    command: 'noctis trace /api/stream --last 1m',
    lines: [
      { text: '→ Sampling 1,240 active requests…', tone: '' },
      { text: '  p50: 14ms   p95: 38ms   errors: 0.00%', tone: 'is-accent' },
      { text: '→ Bottleneck check: zero cold starts detected', tone: '' },
      { text: '✓ Stream health optimal across all shards', tone: 'is-ok' },
    ],
  },
  {
    id: 'scale',
    label: 'scale',
    command: 'noctis autoscale --min 4 --max 64',
    lines: [
      { text: '→ Updating policy for cluster prod-violet-02', tone: '' },
      { text: '→ Burst headroom reserved: +60 workers', tone: '' },
      { text: '✓ Zero-downtime rollout complete (1.8s)', tone: 'is-accent' },
      { text: '✓ Policy synced to global control plane', tone: 'is-ok' },
    ],
  },
]

export function NeonTerminal() {
  const [presetId, setPresetId] = useState('deploy')
  const [runKey, setRunKey] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)

  const preset = PRESETS.find((item) => item.id === presetId) ?? PRESETS[0]

  useEffect(() => {
    let chars = 0
    let lines = 0
    let lineTimer = 0

    const typeTimer = window.setInterval(() => {
      chars += 1
      setCharCount(chars)

      if (chars >= preset.command.length) {
        window.clearInterval(typeTimer)
        lineTimer = window.setInterval(() => {
          lines += 1
          setVisibleLines(lines)
          if (lines >= preset.lines.length) {
            window.clearInterval(lineTimer)
          }
        }, 320)
      }
    }, 34)

    return () => {
      window.clearInterval(typeTimer)
      window.clearInterval(lineTimer)
    }
  }, [preset, runKey])

  const selectPreset = (id) => {
    setPresetId(id)
    setCharCount(0)
    setVisibleLines(0)
    setRunKey((key) => key + 1)
  }

  const replay = () => {
    setCharCount(0)
    setVisibleLines(0)
    setRunKey((key) => key + 1)
  }

  return (
    <div className="nnr-terminal-wrap">
      <div className="nnr-terminal">
        <div className="nnr-term-bar">
          <div className="nnr-term-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="nnr-term-title">noctis-cli — zsh</span>
          <button type="button" className="nnr-term-run" onClick={replay}>
            <PlaySmallIcon size={10} />
            <span>Run</span>
          </button>
        </div>

        <div className="nnr-term-body" aria-live="polite">
          <div className="nnr-cmd-line">
            <span className="nnr-prompt">$</span>
            <span>
              {preset.command.slice(0, charCount)}
              <span className="nnr-cursor" aria-hidden="true" />
            </span>
          </div>

          {preset.lines.slice(0, visibleLines).map((line) => (
            <p
              key={`${preset.id}-${line.text}`}
              className={`nnr-out-line ${line.tone}`}
            >
              {line.text}
            </p>
          ))}
        </div>

        <div className="nnr-term-tabs" role="tablist" aria-label="Terminal commands">
          {PRESETS.map((item) => {
            const isActive = item.id === presetId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`nnr-term-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => selectPreset(item.id)}
              >
                $ {item.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
