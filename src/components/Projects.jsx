import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import projects, { CATEGORIES } from '../data/projects'
import { asset } from '../lib/asset'
import ProjectArt from './ProjectArt'
import { Reveal, Section, Tag, btn } from './ui'

/** Illustration (or your own image) on a soft gradient wash. */
export function ProjectVisual({ project, className = '', artClassName = 'p-6' }) {
  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <div
        className="absolute inset-0 opacity-70 transition-transform duration-700 group-hover:scale-110"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, color-mix(in oklab, var(--g1) 18%, transparent), transparent 55%), radial-gradient(circle at 85% 80%, color-mix(in oklab, var(--g3) 18%, transparent), transparent 55%), radial-gradient(circle at 70% 10%, color-mix(in oklab, var(--g2) 12%, transparent), transparent 50%)',
        }}
        aria-hidden="true"
      />
      {project.image ? (
        <img src={asset(project.image)} alt="" loading="lazy" className="relative size-full object-cover" />
      ) : (
        <ProjectArt type={project.art} className={`relative size-full transition-transform duration-500 group-hover:scale-[1.04] ${artClassName}`} />
      )}
    </div>
  )
}

/** Card that tilts slightly toward the cursor. */
function TiltCard({ children, className = '' }) {
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20 })
  const sry = useSpring(ry, { stiffness: 200, damping: 20 })

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    if (reduce) return
    rx.set((0.5 - py) * 6)
    ry.set((px - 0.5) * 8)
  }
  function onLeave() {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={`spotlight group ${className}`}
    >
      {children}
    </motion.div>
  )
}

function PrivacyNote({ project }) {
  if (project.github) return null
  if (!project.private) return null
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.8rem] text-ink-2">
      <Lock className="size-3.5" aria-hidden="true" />
      Internal work
    </span>
  )
}

function ProjectCard({ project }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <Link
        to={`/projects/${project.id}`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-rule bg-paper/80 shadow-soft backdrop-blur-sm transition-colors group-hover:border-accent/40"
      >
        <ProjectVisual project={project} className="aspect-[16/10] border-b border-rule" />
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[0.78rem] text-accent">{project.category}</p>
            <PrivacyNote project={project} />
          </div>
          <h3 className="mt-2 text-[1.15rem] leading-snug font-semibold tracking-[-0.01em]">{project.title}</h3>
          <p className="mt-2.5 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
            {project.tech.length > 3 && <Tag>+{project.tech.length - 3}</Tag>}
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.95rem] font-medium">
            Read case study
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </TiltCard>
  )
}

/** Desktop: sticky panel describing the project in view, large visuals scrolling beside it. */
function FeaturedShowcase({ items }) {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [items])

  const p = items[active]
  return (
    <div className="hidden gap-12 lg:grid lg:grid-cols-[0.85fr_1.15fr]">
      <aside className="sticky top-32 self-start" aria-label="Project in view">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-[0.8rem] text-accent">
              {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {p.category}
            </p>
            <h3 className="mt-3 text-[2rem] leading-[1.1] font-semibold tracking-[-0.025em]">{p.title}</h3>
            <p className="mt-4 leading-relaxed text-ink-2">{p.summary}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <Tag key={t} strong>
                  {t}
                </Tag>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-4">
              <Link to={`/projects/${p.id}`} className={btn.primary}>
                Read case study
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <PrivacyNote project={p} />
            </div>
          </motion.div>
        </AnimatePresence>

        <ol className="mt-10 space-y-1 border-l border-rule">
          {items.map((it, i) => (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                className={`-ml-px border-l-2 py-1.5 pl-4 text-left text-[0.92rem] transition-colors ${
                  i === active ? 'border-accent text-ink' : 'border-transparent text-ink-2 hover:text-ink'
                }`}
              >
                {it.title}
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div className="space-y-8">
        {items.map((it, i) => (
          <div key={it.id} ref={(el) => (refs.current[i] = el)} data-index={i}>
            <TiltCard className="rounded-[2rem]">
              <Link
                to={`/projects/${it.id}`}
                aria-label={`Read case study: ${it.title}`}
                className="block overflow-hidden rounded-[2rem] border border-rule shadow-soft transition-colors group-hover:border-accent/40"
              >
                <ProjectVisual project={it} className="aspect-[4/3]" artClassName="p-12" />
                <span className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--glass)] px-4 py-2 text-[0.85rem] font-medium opacity-0 shadow-soft backdrop-blur-md transition-opacity group-hover:opacity-100">
                  Read case study <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </TiltCard>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const featured = useMemo(() => projects.filter((p) => p.featured), [])

  const counts = useMemo(() => {
    const c = { All: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])
  const filters = ['All', ...CATEGORIES.filter((c) => counts[c])]
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section
      id="projects"
      index="04 — work"
      title="Selected work."
      lede="Machine learning, analytics, automation and research. Work done for my employer is described without confidential details."
    >
      {featured.length > 0 && (
        <>
          <FeaturedShowcase items={featured} />
        </>
      )}

      <Reveal className={`flex flex-wrap items-end justify-between gap-6 ${featured.length ? 'lg:mt-24' : ''}`}>
        <h3 className="hidden text-2xl font-semibold tracking-tight lg:block">All projects</h3>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className="relative shrink-0 rounded-full px-4 py-1.5 text-[0.9rem]"
            >
              {filter === f && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
              )}
              <span className={`relative ${filter === f ? 'text-paper' : 'text-ink-2 hover:text-ink'}`}>
                {f}
                <span className="ml-1.5 font-mono text-[0.75rem] opacity-60">{counts[f]}</span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      <LayoutGroup>
        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </Section>
  )
}
