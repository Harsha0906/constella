import { useEffect, useRef } from 'react'

export default function TextParticles({ entering }) {
  const canvasRef = useRef()
  const dotsRef = useRef([])
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const rafRef = useRef()
  const enteringRef = useRef(false)

  useEffect(() => {
    enteringRef.current = entering
  }, [entering])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const DPR = window.devicePixelRatio || 1
    const W = window.innerWidth  // full screen width
    const H = 340                 // fixed height

    canvas.width = W * DPR
    canvas.height = H * DPR
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(DPR, DPR)

    async function init() {
      await document.fonts.load('900 200px "Bebas Neue"')

      const sample = document.createElement('canvas')
      sample.width = W
      sample.height = H
      const sctx = sample.getContext('2d')

      const fontSize = Math.min(W * 0.135, 210)  // fills width
      sctx.fillStyle = '#ffffff'
      sctx.font = `900 ${fontSize}px "Bebas Neue", sans-serif`
      sctx.textAlign = 'center'
      sctx.textBaseline = 'middle'

      // Stretch text vertically
      sctx.scale(1, 1.4)
      sctx.fillText('CONSTELLA', W / 2, (H / 2) / 1.4)
      sctx.scale(1, 1 / 1.4) // reset scale

      const imageData = sctx.getImageData(0, 0, W, H)
      const GAP = 6

      const dots = []
      for (let y = 0; y < H; y += GAP) {
        for (let x = 0; x < W; x += GAP) {
          const i = (y * W + x) * 4
          if (imageData.data[i + 3] > 128) {
            dots.push({
              ox: x,
              oy: y,
              x: x,
              y: y,
              vx: 0,
              vy: 0,
              r: 2.8 + Math.random() * 0.8,        // slight size variation too
              opacity: 0,
              targetOpacity: 0,
              brightness: 0.5 + Math.random() * 0.5, // each dot 50%-100% brightness
              superX: (Math.random() - 0.5) * W * 2,
              superY: (Math.random() - 0.5) * H * 4,
            })
          }
        }
      }

      dotsRef.current = dots

      // Fade in after 800ms
      setTimeout(() => {
        dots.forEach(d => { d.targetOpacity = 1 })
      }, 800)

      animate()
    }

    function animate() {
      ctx.clearRect(0, 0, W, H)



      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      const REPEL_RADIUS = 45
      const REPEL_STRENGTH = 6
      const isEntering = enteringRef.current

      dotsRef.current.forEach(d => {
        if (isEntering) {
          // Supernova
          d.vx += (d.superX - d.x) * 0.04
          d.vy += (d.superY - d.y) * 0.04
          d.vx *= 0.85
          d.vy *= 0.85
          d.x += d.vx
          d.y += d.vy
          d.opacity *= 0.96
        } else {
          // Mouse repulsion
          const dx = d.x - mx
          const dy = d.y - my
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < REPEL_RADIUS && dist > 0) {
            const force = (REPEL_RADIUS - dist) / REPEL_RADIUS
            d.vx += (dx / dist) * force * REPEL_STRENGTH
            d.vy += (dy / dist) * force * REPEL_STRENGTH
          }

          // Spring back to origin
          d.vx += (d.ox - d.x) * 0.12
          d.vy += (d.oy - d.y) * 0.12

          // Damping
          d.vx *= 0.78
          d.vy *= 0.78

          d.x += d.vx
          d.y += d.vy

          // Slow fade in
          d.opacity += (d.targetOpacity - d.opacity) * 0.02
        }

        // Draw dot
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${d.opacity * d.brightness})`
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(animate)
    }

    init()

    return () => {
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  function handleMouseMove(e) {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  function handleMouseLeave() {
    mouseRef.current = { x: -9999, y: -9999 }
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'block',
        cursor: 'crosshair',
        pointerEvents: 'all',
      }}
    />
  )
}