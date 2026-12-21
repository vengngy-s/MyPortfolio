import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import projects, { CATEGORIES } from '../data/projects'
import { asset } from '../lib/asset'
import ProjectArt from './ProjectArt'
import ProjectModal from './ProjectModal'
import { GithubIcon } from './BrandIcons'
import Section, { Tag, btn } from './Section'

const INITIAL_COUNT = 6

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  const counts = useMemo(() => {
    const c = { All: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const visible = filter === 'All' && !showAll ? filtered.slice(0, INITIAL_COUNT) : filtered
  const filters = ['All', ...CATEGORIES.filter((c) => counts[c])]

  return (
    <Section
      id="projects"
      title="Featured projects"
      lede="Selected work in machine learning, analytics, automation and research. Work done for my employer is described without confidential details."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-1.5 text-[0.9rem] transition-colors ${
              filter === f
                ? 'border-ink bg-ink text-paper'
                : 'border-rule text-ink-2 hover:border-ink/40 hover:text-ink'
            }`}
          >
            {f}
            <span className={`ml-1.5 tabular-nums ${filter === f ? 'opacity-70' : 'opacity-60'}`}>{counts[f]}</span>
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-rule bg-paper transition-colors hover:border-accent/50"
              >
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="block border-b border-rule bg-paper-2 text-left"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {p.image ? (
                    <img src={asset(p.image)} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  ) : (
                    <ProjectArt type={p.art} className="aspect-[16/9] w-full p-3" />
                  )}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[0.85rem] font-medium text-accent">{p.category}</p>
                  <h3 className="mt-1 text-[1.1rem] leading-snug font-semibold">{p.title}</h3>
                  <p className="mt-2.5 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-2">{p.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                    {p.tech.length > 4 && <Tag>+{p.tech.length - 4}</Tag>}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <button type="button" onClick={() => setSelected(p)} className={btn.ghost}>
                      View details
                    </button>
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink-2 transition-colors hover:text-accent"
                        aria-label={`${p.title} on GitHub`}
                      >
                        <GithubIcon className="size-[1.15rem]" />
                      </a>
                    ) : p.private ? (
                      <span className="inline-flex items-center gap-1.5 text-[0.8rem] text-ink-2">
                        <Lock className="size-3.5" aria-hidden="true" />
                        Internal work
                      </span>
                    ) : null}
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      {filter === 'All' && filtered.length > INITIAL_COUNT && (
        <div className="mt-8">
          <button type="button" onClick={() => setShowAll((s) => !s)} className={btn.secondary}>
            {showAll ? 'Show fewer projects' : `Show all ${filtered.length} projects`}
          </button>
        </div>
      )}

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  )
}
