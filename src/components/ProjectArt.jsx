/**
 * Small built-in illustrations for project cards, drawn as SVG so they
 * follow the light/dark theme. Choose one with `art` in src/data/projects.js.
 */

// deterministic pseudo-random numbers so illustrations are stable
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const W = 320
const H = 180
const ink = 'var(--ink)'
const faint = 'var(--rule)'
const accent = 'var(--accent)'

function Axes() {
  return <path d={`M40 20 V150 H290`} stroke={faint} strokeWidth="1.5" fill="none" />
}

const arts = {
  roc: () => (
    <>
      <Axes />
      <path d="M40 150 L290 20" stroke={faint} strokeDasharray="4 4" />
      <path d="M40 150 C 60 70, 110 38, 290 22" stroke={accent} strokeWidth="2.5" fill="none" />
      <path d="M40 150 C 70 100, 140 60, 290 26" stroke={ink} strokeOpacity=".35" strokeWidth="1.5" fill="none" />
    </>
  ),
  funnel: () => (
    <>
      {[230, 180, 130, 86, 50].map((w, i) => (
        <rect key={i} x={(W - w) / 2} y={24 + i * 27} width={w} height="18" rx="3" fill={i === 4 ? accent : ink} fillOpacity={i === 4 ? 1 : 0.12 + i * 0.06} />
      ))}
    </>
  ),
  bars: () => {
    const r = rng(7)
    return (
      <>
        <Axes />
        {Array.from({ length: 10 }, (_, i) => {
          const h = 25 + r() * 100
          return <rect key={i} x={54 + i * 23} y={150 - h} width="14" height={h} rx="2" fill={i === 6 ? accent : ink} fillOpacity={i === 6 ? 1 : 0.18} />
        })}
      </>
    )
  },
  network: () => {
    const r = rng(11)
    const nodes = Array.from({ length: 16 }, () => [40 + r() * 240, 24 + r() * 132])
    const edges = []
    nodes.forEach((a, i) => nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 75) edges.push([a, b])
    }))
    const hot = nodes[5]
    return (
      <>
        {edges.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ink} strokeOpacity=".15" />)}
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill={ink} fillOpacity=".45" />)}
        <circle cx={hot[0]} cy={hot[1]} r="14" fill="none" stroke={accent} strokeWidth="2" />
        <circle cx={hot[0]} cy={hot[1]} r="5" fill={accent} />
      </>
    )
  },
  pipeline: () => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={30 + i * 100} y="62" width="60" height="56" rx="6" fill={i === 2 ? accent : 'none'} fillOpacity={i === 2 ? 0.15 : 0} stroke={i === 2 ? accent : ink} strokeOpacity={i === 2 ? 1 : 0.4} strokeWidth="1.5" />
          {[0, 1, 2].map((k) => <line key={k} x1={42 + i * 100} x2={78 + i * 100} y1={78 + k * 12} y2={78 + k * 12} stroke={i === 2 ? accent : ink} strokeOpacity={i === 2 ? 0.8 : 0.3} strokeWidth="2" />)}
          {i < 2 && <path d={`M${94 + i * 100} 90 H${126 + i * 100} m-6 -5 l6 5 l-6 5`} stroke={ink} strokeOpacity=".45" fill="none" strokeWidth="1.5" />}
        </g>
      ))}
    </>
  ),
  bell: () => {
    const pts = Array.from({ length: 61 }, (_, i) => {
      const x = -3 + i * 0.1
      return [40 + ((x + 3) / 6) * 250, 150 - 120 * Math.exp(-((x - 0.4) ** 2) / 0.9)]
    })
    return (
      <>
        <Axes />
        {Array.from({ length: 12 }, (_, i) => {
          const x = -3 + (i + 0.5) * 0.5
          const h = 112 * Math.exp(-((x - 0.4) ** 2) / 0.9)
          return <rect key={i} x={42 + i * 20.8} y={150 - h} width="18" height={h} fill={ink} fillOpacity=".1" />
        })}
        <path d={'M' + pts.map((p) => p.join(' ')).join(' L')} stroke={accent} strokeWidth="2.5" fill="none" />
      </>
    )
  },
  calendar: () => {
    const r = rng(23)
    return (
      <>
        {Array.from({ length: 5 }, (_, row) => Array.from({ length: 12 }, (_, col) => {
          const v = r()
          const due = col === 8 && row === 2
          return <rect key={`${row}-${col}`} x={44 + col * 20} y={36 + row * 22} width="15" height="15" rx="3" fill={due ? accent : ink} fillOpacity={due ? 1 : 0.06 + v * 0.3} />
        }))}
        <circle cx="211.5" cy="87.5" r="13" fill="none" stroke={accent} strokeWidth="1.5" />
      </>
    )
  },
  phase: () => {
    const pts = []
    let x = 2.6, y = 0
    for (let i = 0; i < 900; i++) {
      const dt = 0.03
      const dx = y, dy = -Math.sin(x) - 0.25 * y
      x += dt * dx; y += dt * dy
      pts.push([160 + x * 42, 90 - y * 30])
    }
    return (
      <>
        <line x1="20" x2="300" y1="90" y2="90" stroke={faint} />
        <line x1="160" x2="160" y1="12" y2="168" stroke={faint} />
        <ellipse cx="160" cy="90" rx="128" ry="62" fill="none" stroke={accent} strokeWidth="2" />
        <path d={'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L')} stroke={ink} strokeOpacity=".55" strokeWidth="1.4" fill="none" />
        <circle cx="160" cy="90" r="4" fill={accent} />
      </>
    )
  },
  signal: () => {
    const line = (amp, off, bump) =>
      'M' + Array.from({ length: 141 }, (_, i) => {
        const x = 20 + i * 2
        const b = bump ? 26 * Math.exp(-((x - 175) ** 2) / 500) * Math.sin(x / 3) : 0
        return `${x} ${(off + amp * Math.sin(x / 9 + off) + b).toFixed(1)}`
      }).join(' L')
    return (
      <>
        <path d={line(5, 45, false)} stroke={ink} strokeOpacity=".25" strokeWidth="1.5" fill="none" />
        <path d={line(6, 90, true)} stroke={accent} strokeWidth="2" fill="none" />
        <path d={line(5, 135, false)} stroke={ink} strokeOpacity=".25" strokeWidth="1.5" fill="none" />
      </>
    )
  },
  air: () => {
    const r = rng(41)
    let v = 90
    const pts = Array.from({ length: 50 }, (_, i) => {
      v += (r() - 0.48) * 16
      v = Math.max(35, Math.min(140, v))
      return [42 + i * 5, v]
    })
    return (
      <>
        <Axes />
        <line x1="40" x2="290" y1="62" y2="62" stroke={accent} strokeDasharray="5 4" strokeWidth="1.5" />
        <path d={'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L')} stroke={ink} strokeOpacity=".6" strokeWidth="1.8" fill="none" />
        {pts.filter((p) => p[1] < 62).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill={accent} />)}
      </>
    )
  },
}

export default function ProjectArt({ type = 'bars', className = '' }) {
  const Art = arts[type] ?? arts.bars
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Art />
    </svg>
  )
}
