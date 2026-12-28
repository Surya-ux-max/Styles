import { useEffect, useState } from 'react'

export function SolsticeTerminal({ chapter, runKey, onReplay }) {
  const [charCount, setCharCount] = useState(0)
  const [lineCount, setLineCount] = useState(0)

  useEffect(() => {
    let chars = 0
    let lines = 0
    let lineTimer = 0

    const typeTimer = window.setInterval(() => {
      chars += 1
      setCharCount(chars)
      if (chars >= chapter.command.length) {
        window.clearInterval(typeTimer)
        lineTimer = window.setInterval(() => {
          lines += 1
          setLineCount(lines)
          if (lines >= chapter.output.length) {
            window.clearInterval(lineTimer)
          }
        }, 300)
      }
    }, 30)

    return () => {
      window.clearInterval(typeTimer)
      window.clearInterval(lineTimer)
    }
  }, [chapter, runKey])

  return (
    <div className="sol-terminal-wrap">
      <div className="sol-terminal">
        <div className="sol-term-top">
          <div className="sol-term-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>solstice — chapter {chapter.num}</span>
          <span>{chapter.code}</span>
        </div>

        <div className="sol-term-body" aria-live="polite">
          <div className="sol-term-cmd">
            <span className="sol-prompt">›</span>
            <span>
              {chapter.command.slice(0, charCount)}
              <span className="sol-cursor" aria-hidden="true" />
            </span>
          </div>

          {chapter.output.slice(0, lineCount).map((line) => (
            <p
              key={`${chapter.id}-${line.text}`}
              className={`sol-term-line ${line.warm ? 'is-warm' : ''}`}
            >
              {line.text}
            </p>
          ))}
        </div>

        <div className="sol-term-foot">
          <span>{chapter.status}</span>
          <button
            type="button"
            className="sol-replay-btn"
            onClick={onReplay}
          >
            Replay
          </button>
        </div>
      </div>
    </div>
  )
}
