import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrainCircuit, ChartScatter, CodeXml, Database, GitBranch, Sparkles, Wrench } from 'lucide-react'
import skills from '../data/skills'
import { Reveal, Section, SpotlightCard } from './ui'

// Icons available to skill groups in src/data/skills.js.
// To use another Lucide icon, import it above and add it here.
const ICONS = { Code2: CodeXml, CodeXml, GitBranch, BrainCircuit, ChartScatter, Wrench, Sparkles, Database }

/**
 * Category list on the left, the selected category's skills on the right.
 * On small screens the categories become a horizontal scroller.
 */
export default function Skills() {
  const [active, setActive] = useState(0)
  const group = skills[active]
  const Icon = ICONS[group.icon] ?? Sparkles

  return (
    <Section id="skills" index="03 — skills" title="The toolkit." lede="Methods and tools I use, grouped by area. Pick a category to explore it.">
      <Reveal className="grid gap-4 lg:grid-cols-[18rem_1fr]">
        <div role="tablist" aria-label="Skill categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
          {skills.map((g, i) => {
            const GIcon = ICONS[g.icon] ?? Sparkles
            const selected = i === active
            return (
              <button
                key={g.group}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="skill-panel"
                onClick={() => setActive(i)}
                className={`relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors ${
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
                <span className="relative font-medium whitespace-nowrap">{g.group}</span>
                <span className="relative ml-auto hidden font-mono text-[0.8rem] text-ink-2 lg:inline">{g.items.length}</span>
              </button>
            )
          })}
        </div>

        <SpotlightCard id="skill-panel" role="tabpanel" className="relative min-h-80 overflow-hidden p-7 md:p-10">
          <div
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--g2), transparent 70%)' }}
            aria-hidden="true"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient text-white shadow-[0_10px_30px_-10px_var(--g2)]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{group.group}</h3>
                  <p className="text-[0.9rem] text-ink-2">{group.items.length} skills</p>
                </div>
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {group.items.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.03 * i, duration: 0.25 }}
                    className="group flex items-center gap-2.5 rounded-xl border border-rule bg-paper/80 px-3.5 py-3 text-[0.95rem] transition-colors hover:border-accent/50"
                  >
                    <span className="size-2 shrink-0 rounded-full bg-gradient transition-transform group-hover:scale-125" aria-hidden="true" />
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </Reveal>
    </Section>
  )
}
