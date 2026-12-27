import { useEffect, useRef } from 'react'

export function ParticleWave() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    if (!context) return undefined

    let frameId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time) => {
      const t = time * 0.00055
      context.clearRect(0, 0, width, height)

      const cols = Math.min(92, Math.max(40, Math.floor(width / 14)))
      const rows = 26

      for (let r = 0; r < rows; r += 1) {
        const depth = r / (rows - 1)
        const perspective = 0.25 + depth * 0.75
        const rowSpread = width * (1.28 - depth * 0.16)
        const startX = (width - rowSpread) * 0.5
        const baseY = height * (0.28 + depth * 0.74)

        for (let c = 0; c < cols; c += 1) {
          const u = c / (cols - 1)
          const waveA = Math.sin(u * Math.PI * 3.1 + t + depth * 2.2) * (16 + depth * 24)
          const waveB = Math.cos(u * Math.PI * 1.9 - t * 0.7 + depth * 3.4) * (10 + depth * 16)
          const ridge = Math.sin((u - 0.5) * Math.PI) * -28 * (1 - depth * 0.4)

          const x = startX + u * rowSpread
          const y = baseY + waveA + waveB + ridge

          const edgeFade = Math.sin(u * Math.PI)
          const depthFade = Math.pow(depth, 0.7) * (1 - depth * 0.15)
          const crestBoost = Math.max(0, (-(waveA + waveB) + 18) / 56)
          const alpha = Math.min(0.88, (0.09 + crestBoost * 0.58) * (0.35 + edgeFade * 0.65) * (0.4 + depthFade * 0.7))
          const radius = 0.75 + perspective * 1.1 + crestBoost * 0.45

          context.fillStyle = `rgba(220, 228, 255, ${alpha.toFixed(3)})`
          context.beginPath()
          context.arc(x, y, radius, 0, Math.PI * 2)
          context.fill()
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

  return <canvas ref={canvasRef} className="fut-wave-canvas" aria-hidden="true" />
}
