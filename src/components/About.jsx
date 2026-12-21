import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { Compass, Sparkles } from 'lucide-react'
import site from '../config/site'
import journey from '../data/journey'
import projects from '../data/projects'
import skills from '../data/skills'
import { Reveal, Section, SpotlightCard } from './ui'

/** Number that counts up the first time it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{v}</span>
}

const TERMINAL = [
  { p: '>>>', t: 'from sean import DataScientist' },
  { p: '>>>', t: 'me = DataScientist(city="Phnom Penh")' },
  { p: '>>>', t: 'me.focus' },
  { p: '', t: "['machine learning', 'statistics', 'AI']", out: true },
  { p: '>>>', t: 'me.fit(data="customer transactions")' },
  { p: '', t: '✓ insights ready for the business', out: true, ok: true },
]

/** A small Python session that types itself when visible. */
function Terminal() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const reduce = useReducedMotion()
  const [line, setLine] = useState(reduce ? TERMINAL.length : 0)
  const [chars, setChars] = useState(0)

  useEffect(() => {
    if (!inView || reduce || line >= TERMINAL.length) return
    const cur = TERMINAL[line]
    if (cur.out) {
      const t = setTimeout(() => {
        setLine((l) => l + 1)
        setChars(0)
      }, 350)
      return () => clearTimeout(t)
    }
    if (chars < cur.t.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 28)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setLine((l) => l + 1)
      setChars(0)
    }, 260)
    return () => clearTimeout(t)
  }, [inView, line, chars, reduce])

  return (
    <div ref={ref} className="flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-[#0b1426] text-[#d7e1f3] shadow-soft">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[0.75rem] text-white/50">sean.py</span>
      </div>
      <pre className="flex-1 overflow-x-auto p-4 font-mono text-[0.78rem] leading-[1.75] whitespace-pre-wrap">
        {TERMINAL.map((l, i) => {
          if (i > line) return null
          const text = i < line ? l.t : l.out ? '' : l.t.slice(0, chars)
          if (i === line && l.out) return null
          return (
            <div key={i} className={l.out ? (l.ok ? 'text-[#5ed3a0]' : 'text-[#9fb4d8]') : ''}>
              {l.p && <span className="mr-2 text-[#6f9bff]">{l.p}</span>}
              {text}
              {i === line && <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-[#6f9bff]" style={{ animation: 'blink 1s steps(1) infinite' }} />}
            </div>
          )
        })}
      </pre>
    </div>
  )
}

export default function About() {
  const skillCount = skills.reduce((n, g) => n + g.items.length, 0)
  const stats = [
    { n: projects.length, label: 'projects in this portfolio' },
    { n: skillCount, label: 'tools and methods' },
    { n: site.countries.length, label: `countries studied or worked in` },
  ]

  return (
    <Section id="about" index="01 — about" title="Data, models and the questions behind them." lede="Who I am, what I focus on and how I got here.">
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2 lg:row-span-2">
          <SpotlightCard className="h-full p-7 md:p-9">
            <div className="max-w-[62ch] space-y-5 leading-relaxed">
              {site.about.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-[1.2rem] leading-relaxed' : 'text-ink-2'}>
                  {p}
                </p>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard className="grid h-full grid-cols-3 gap-2 p-6 lg:grid-cols-1 lg:gap-5">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-gradient text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight tabular-nums">
                  <CountUp to={s.n} />
                </p>
                <p className="mt-1.5 text-[0.85rem] leading-snug text-ink-2">{s.label}</p>
              </div>
            ))}
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.12} className="min-h-64">
          <Terminal />
        </Reveal>

        <Reveal>
          <SpotlightCard className="h-full p-7">
            <h3 className="flex items-center gap-2 font-semibold">
              <Sparkles className="size-4 text-accent" aria-hidden="true" /> What I work on
            </h3>
            <ul className="mt-5 space-y-2.5">
              {site.focusAreas.map((f) => (
                <li key={f} className="flex gap-3 text-ink-2">
                  <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gradient" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <SpotlightCard className="h-full p-7">
            <h3 className="flex items-center gap-2 font-semibold">
              <Compass className="size-4 text-accent" aria-hidden="true" /> Journey
            </h3>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-5 xl:gap-4">
              {journey.map((j, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="relative border-l border-rule pl-4 xl:border-t xl:border-l-0 xl:pt-4 xl:pl-0"
                >
                  <span
                    className={`absolute top-1.5 -left-[5px] size-[9px] rounded-full xl:-top-[5px] xl:left-0 ${
                      j.year === 'Now' ? 'bg-gradient ring-4 ring-accent-soft' : 'border-2 border-ink-2 bg-paper'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[0.8rem] font-semibold text-accent">{j.year}</p>
                  <p className="mt-1 text-[0.92rem] leading-snug">{j.text}</p>
                </motion.li>
              ))}
            </ol>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}
