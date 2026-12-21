import { useEffect, useRef } from 'react'

/**
 * Live phase portrait of a damped pendulum (a benchmark system from the thesis):
 *   θ' = ω,   ω' = −sin θ − bω
 * Particles follow the vector field and leave fading trails.
 * The blue curve is the energy level set E = ω²/2 + (1 − cos θ) = c, with c below
 * the saddle energy 2. Energy is a Lyapunov function here, so every trajectory
 * that starts inside the curve settles at the equilibrium (0, 0).
 *
 * Two stacked canvases: trails on the bottom, axes + curve on top, so the
 * fading trails never erase the overlay.
 */

const DAMPING = 0.45
const LEVEL = 1.92
const Y_RANGE = 3.4

function field(x, y) {
  return [y, -Math.sin(x) - DAMPING * y]
}

function readColors() {
  const s = getComputedStyle(document.documentElement)
  const v = (name, fallback) => s.getPropertyValue(name).trim() || fallback
  return {
    plot: v('--plot', '#0e1b33'),
    accent: v('--accent', '#2c62d6'),
    rule: v('--rule', '#dce3ed'),
    ink2: v('--ink-2', '#4a5a76'),
    paper: v('--paper', '#ffffff'),
  }
}

export default function PhasePortrait({ className = 'relative', statsRef }) {
  const trailsRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    const trails = trailsRef.current
    const overlay = overlayRef.current
    const tctx = trails.getContext('2d')
    const octx = overlay.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let xRange = 4
    let raf = 0
    let running = false
    let visible = true
    let colors = readColors()
    let particles = []

    const toPx = (x, y) => [((x + xRange) / (2 * xRange)) * w, ((Y_RANGE - y) / (2 * Y_RANGE)) * h]

    const spawn = () => ({
      x: (Math.random() * 2 - 1) * xRange,
      y: (Math.random() * 2 - 1) * Y_RANGE,
      life: 600 + Math.random() * 700,
    })

    // a trajectory "comes to rest" when it reaches a stable equilibrium θ = 2kπ, ω = 0
    function atRest(p) {
      const k = Math.round(p.x / (2 * Math.PI))
      return Math.abs(p.x - 2 * Math.PI * k) < 0.15 && Math.abs(p.y) < 0.15
    }

    function step(p, dt) {
      const [k1x, k1y] = field(p.x, p.y)
      const [k2x, k2y] = field(p.x + 0.5 * dt * k1x, p.y + 0.5 * dt * k1y)
      p.x += dt * k2x
      p.y += dt * k2y
    }

    function sizeCanvas(c, ctx, dpr) {
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawOverlay() {
      const c = octx
      c.clearRect(0, 0, w, h)
      c.lineWidth = 1
      c.strokeStyle = colors.rule

      const [ax0, ay] = toPx(-xRange, 0)
      const [ax1] = toPx(xRange, 0)
      const [axX, ayTop] = toPx(0, Y_RANGE)
      const [, ayBot] = toPx(0, -Y_RANGE)
      c.beginPath()
      c.moveTo(ax0, ay)
      c.lineTo(ax1, ay)
      c.moveTo(axX, ayTop)
      c.lineTo(axX, ayBot)
      c.stroke()

      c.fillStyle = colors.ink2
      c.font = '12px "Schibsted Grotesk Variable", system-ui, sans-serif'
      c.textAlign = 'center'
      for (let k = -3; k <= 3; k++) {
        if (k === 0) continue
        const xv = k * Math.PI
        if (Math.abs(xv) > xRange - 0.25) continue
        const [tx, ty] = toPx(xv, 0)
        c.beginPath()
        c.moveTo(tx, ty - 4)
        c.lineTo(tx, ty + 4)
        c.stroke()
        const label = Math.abs(k) === 1 ? 'π' : `${Math.abs(k)}π`
        c.fillText(k < 0 ? `−${label}` : label, tx, ty + 18)
      }
      c.textAlign = 'right'
      c.fillText('θ', w - 6, ay - 8)
      c.textAlign = 'left'
      c.fillText('ω', axX + 8, 16)

      // region of attraction certified by the energy level set
      const pts = []
      const n = 240
      for (let i = 0; i <= n; i++) {
        const x = -Math.PI + (2 * Math.PI * i) / n
        const v = 2 * (LEVEL - (1 - Math.cos(x)))
        if (v >= 0) pts.push([x, Math.sqrt(v)])
      }
      c.beginPath()
      pts.forEach(([x, y], i) => {
        const [px, py] = toPx(x, y)
        i ? c.lineTo(px, py) : c.moveTo(px, py)
      })
      for (let i = pts.length - 1; i >= 0; i--) {
        const [px, py] = toPx(pts[i][0], -pts[i][1])
        c.lineTo(px, py)
      }
      c.closePath()
      c.strokeStyle = colors.accent
      c.lineWidth = 1.75
      c.stroke()

      // saddle points (unstable equilibria) at θ = ±π
      ;[-Math.PI, Math.PI].forEach((xv) => {
        if (Math.abs(xv) > xRange) return
        const [sx, sy] = toPx(xv, 0)
        c.beginPath()
        c.arc(sx, sy, 3.5, 0, Math.PI * 2)
        c.fillStyle = colors.paper
        c.fill()
        c.strokeStyle = colors.ink2
        c.lineWidth = 1.25
        c.stroke()
      })
    }

    function drawStatic() {
      tctx.clearRect(0, 0, w, h)
      tctx.strokeStyle = colors.plot
      tctx.globalAlpha = 0.25
      tctx.lineWidth = 1
      for (let i = 0; i < 90; i++) {
        const p = spawn()
        tctx.beginPath()
        let [px, py] = toPx(p.x, p.y)
        tctx.moveTo(px, py)
        for (let s = 0; s < 400; s++) {
          step(p, 0.03)
          ;[px, py] = toPx(p.x, p.y)
          tctx.lineTo(px, py)
        }
        tctx.stroke()
      }
      tctx.globalAlpha = 1
    }

    function frame() {
      // fade previous trails toward transparent (theme-independent)
      tctx.globalCompositeOperation = 'destination-out'
      tctx.fillStyle = 'rgba(0,0,0,0.07)'
      tctx.fillRect(0, 0, w, h)
      tctx.globalCompositeOperation = 'source-over'

      tctx.strokeStyle = colors.plot
      tctx.globalAlpha = 0.5
      tctx.lineWidth = 1.1
      tctx.beginPath()
      for (const p of particles) {
        const [x0, y0] = toPx(p.x, p.y)
        step(p, 0.028)
        const [x1, y1] = toPx(p.x, p.y)
        tctx.moveTo(x0, y0)
        tctx.lineTo(x1, y1)
        p.life -= 1
        if (atRest(p)) {
          if (statsRef) statsRef.current.settled += 1
          Object.assign(p, spawn())
        } else if (p.life <= 0 || Math.abs(p.y) > Y_RANGE * 1.3) Object.assign(p, spawn())
      }
      tctx.stroke()
      tctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    function start() {
      if (running || reduceMotion || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(frame)
    }
    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    function resize() {
      const rect = trails.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      xRange = Y_RANGE * (w / h)
      sizeCanvas(trails, tctx, dpr)
      sizeCanvas(overlay, octx, dpr)
      particles = Array.from({ length: Math.round(Math.min(320, (w * h) / 850)) }, spawn)
      drawOverlay()
      if (reduceMotion) drawStatic()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(trails)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })
    io.observe(trails)

    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    // re-read colors when the theme changes
    const mo = new MutationObserver(() => {
      colors = readColors()
      drawOverlay()
      tctx.clearRect(0, 0, w, h)
      if (reduceMotion) drawStatic()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    document.fonts?.ready.then(drawOverlay)
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [statsRef])

  return (
    <div className={className} aria-hidden="true">
      <canvas ref={trailsRef} className="absolute inset-0 size-full" />
      <canvas ref={overlayRef} className="pointer-events-none absolute inset-0 size-full" />
    </div>
  )
}
