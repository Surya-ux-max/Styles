import { useEffect, useRef } from 'react'

export function HalftoneRing() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let frameId = 0
    let size = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      size = Math.max(1, Math.floor(Math.min(rect.width, rect.height)))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = size * dpr
      canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time) => {
      const t = time * 0.00045
      ctx.clearRect(0, 0, size, size)

      const cx = size * 0.5
      const cy = size * 0.5
      const step = Math.max(9, Math.round(size / 54))
      const ringRadius = size * 0.34
      const ringThickness = size * 0.14

      // Soft luminous violet/magenta crescent behind the halftone pixels
      const arcAngle = -0.35 + Math.sin(t * 0.7) * 0.15
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(arcAngle)
      const grad = ctx.createConicGradient(0, 0, 0)
      grad.addColorStop(0.0, 'rgba(217, 70, 239, 0.72)')
      grad.addColorStop(0.18, 'rgba(168, 85, 247, 0.42)')
      grad.addColorStop(0.36, 'rgba(76, 29, 149, 0.08)')
      grad.addColorStop(0.54, 'rgba(124, 58, 237, 0.65)')
      grad.addColorStop(0.76, 'rgba(109, 40, 217, 0.12)')
      grad.addColorStop(1.0, 'rgba(217, 70, 239, 0.72)')

      ctx.beginPath()
      ctx.arc(0, 0, ringRadius, 0, Math.PI * 2)
      ctx.strokeStyle = grad
      ctx.lineWidth = size * 0.075
      ctx.filter = `blur(${Math.max(12, size * 0.028)}px)`
      ctx.stroke()
      ctx.filter = 'none'
      ctx.restore()

      // Pixelated halftone grid ring
      for (let y = step * 0.5; y < size; y += step) {
        for (let x = step * 0.5; x < size; x += step) {
          const dx = x - cx
          const dy = y - cy
          const dist = Math.hypot(dx, dy)
          const delta = Math.abs(dist - ringRadius)

          if (delta > ringThickness) continue

          const angle = Math.atan2(dy, dx)
          const radialFade = 1 - delta / ringThickness
          const wave = 0.58 + 0.42 * Math.sin(angle * 2 - t * 2.2)
          const intensity = Math.pow(radialFade, 1.35) * wave

          if (intensity < 0.09) continue

          const squareSize = Math.max(1.8, (step * 0.66) * Math.min(1, intensity * 1.15))
          const blend = (Math.sin(angle + t) + 1) * 0.5
          const r = Math.round(124 + blend * 96)
          const g = Math.round(58 + blend * 16)
          const b = Math.round(237 + blend * 12)
          const alpha = Math.min(0.85, intensity * 0.72)

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
          ctx.fillRect(
            x - squareSize * 0.5,
            y - squareSize * 0.5,
            squareSize,
            squareSize,
          )
        }
      }

      frameId = window.requestAnimationFrame(draw)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    frameId = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="nnr-ring-canvas" aria-hidden="true" />
}
