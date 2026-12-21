import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { BrainCircuit, ChartScatter, CodeXml, Database, GitBranch, Sparkles, Wrench } from 'lucide-react'
import skills from '../data/skills'
import { Reveal, Section, SpotlightCard } from './ui'
import { skillIcon } from './skillIcons'

// Icons available to skill groups in src/data/skills.js.
// To use another Lucide icon, import it above and add it here.
const ICONS = { Code2: CodeXml, CodeXml, GitBranch, BrainCircuit, ChartScatter, Wrench, Sparkles, Database }
const N = skills.length

/** Grid of skill tiles for one category. */
function SkillGrid({ group, animate = true }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {group.items.map((s, i) => {
        const SIcon = skillIcon(s)
        return (
          <motion.li
            key={s}
            initial={animate ? { opacity: 0, scale: 0.94, y: 6 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.035 * i, duration: 0.3 }}
            className="group flex items-center gap-3 rounded-xl border border-rule bg-paper/80 px-3 py-2.5 text-[0.95rem] transition-colors hover:border-accent/50"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent transition-transform group-hover:scale-110">
              <SIcon className="size-4" aria-hidden="true" />
            </span>
            {s}
          </motion.li>
        )
      })}
    </ul>
  )
}

function GroupHeader({ group }) {
  const Icon = ICONS[group.icon] ?? Sparkles
  return (
    <div className="flex items-center gap-4">
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient text-white shadow-[0_10px_30px_-10px_var(--g2)]">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight">{group.group}</h3>
        <p className="text-[0.9rem] text-ink-2">{group.items.length} skills</p>
      </div>
    </div>
  )
}

/** One category button on the left; its bar fills while you scroll through that category. */
function CategoryTab({ group, index, active, progress, onSelect }) {
  const fill = useTransform(progress, [index / N, (index + 1) / N], [0, 1])
  const GIcon = ICONS[group.icon] ?? Sparkles
  const selected = index === active
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls="skill-panel"
      onClick={() => onSelect(index)}
      className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-colors ${
        selected ? 'text-ink' : 'text-ink-2 hover:bg-paper-2 hover:text-ink'
      }`}
    >
      {selected && (
        <motion.span
          layoutId="skill-tab"
          className="absolute inset-0 rounded-2xl border border-accent/30 bg-paper shadow-soft"
          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
        />
      )}
      <span
        className={`relative grid size-9 place-items-center rounded-xl transition-colors ${
          selected ? 'bg-gradient text-white' : 'bg-accent-soft text-accent'
        }`}
      >
        <GIcon className="size-[1.05rem]" aria-hidden="true" />
      </span>
      <span className="relative font-medium whitespace-nowrap">{group.group}</span>
      <span className="relative ml-auto font-mono text-[0.8rem] text-ink-2">{group.items.length}</span>
      {/* progress through this category */}
      <motion.span
        className="absolute bottom-0 left-4 h-[2px] origin-left rounded-full bg-gradient"
        style={{ scaleX: fill, width: 'calc(100% - 2rem)' }}
        aria-hidden="true"
      />
    </button>
  )
}

/**
 * Desktop: the skills panel stays pinned while you scroll, and each stretch of
 * scrolling shows the next category. Clicking a category jumps to it.
 * Mobile: every category is shown as its own card, one after another.
 */
export default function Skills() {
  const pinRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(p * N)))
    setActive((cur) => (cur === i ? cur : i))
  })

  function select(i) {
    const el = pinRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const scrollable = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + scrollable * ((i + 0.5) / N), behavior: 'smooth' })
  }

  const group = skills[active]

  return (
    <Section id="skills" index="03 — skills" title="The toolkit." lede="Methods and tools I use, grouped by area. Keep scrolling to move through each one.">
      {/* desktop: pinned, scroll-driven */}
      <div ref={pinRef} className="relative hidden lg:block" style={{ height: `${N * 55 + 45}vh` }}>
        <div className="sticky top-0 flex h-screen items-center">
          <div className="grid w-full gap-4 lg:grid-cols-[18rem_1fr]">
            <div role="tablist" aria-label="Skill categories" className="flex flex-col gap-1">
              {skills.map((g, i) => (
                <CategoryTab key={g.group} group={g} index={i} active={active} progress={scrollYProgress} onSelect={select} />
              ))}
              <p className="mt-4 px-4 font-mono text-[0.8rem] text-ink-2">
                {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
              </p>
            </div>

            <SpotlightCard id="skill-panel" role="tabpanel" className="relative min-h-[26rem] overflow-hidden p-10">
              <div
                className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-25 blur-3xl"
                style={{ background: 'radial-gradient(circle, var(--g2), transparent 70%)' }}
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={group.group}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GroupHeader group={group} />
                  <SkillGrid group={group} />
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* mobile & tablet: stacked cards */}
      <div className="space-y-4 lg:hidden">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={0.03 * i}>
            <SpotlightCard className="p-6">
              <GroupHeader group={g} />
              <SkillGrid group={g} animate={false} />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
