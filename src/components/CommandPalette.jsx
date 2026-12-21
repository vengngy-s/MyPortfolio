import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, CornerDownLeft, FileText, FolderOpen, Hash, Mail, Moon, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import site from '../config/site'
import projects from '../data/projects'
import { asset } from '../lib/asset'
import { useGoToSection } from '../lib/navigation'
import { NAV } from './Navbar'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

/** Ctrl/⌘ + K quick-jump: sections, projects and actions. */
export default function CommandPalette({ open, onClose, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()
  const goTo = useGoToSection()

  const items = useMemo(() => {
    const list = [
      ...[{ id: 'top', label: 'Home' }, ...NAV, { id: 'achievements', label: 'Achievements' }].map((n) => ({
        group: 'Sections',
        label: n.label,
        icon: Hash,
        run: () => goTo(n.id),
      })),
      ...projects.map((p) => ({
        group: 'Projects',
        label: p.title,
        hint: p.category,
        icon: FolderOpen,
        run: () => navigate(`/projects/${p.id}`),
      })),
      { group: 'Actions', label: 'Toggle dark mode', icon: Moon, run: onToggleTheme },
      {
        group: 'Actions',
        label: copied ? 'Email copied' : 'Copy email address',
        hint: site.email,
        icon: Copy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(site.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          } catch {
            window.location.href = `mailto:${site.email}`
          }
        },
      },
      { group: 'Actions', label: 'Send an email', icon: Mail, run: () => (window.location.href = `mailto:${site.email}`) },
      { group: 'Links', label: 'LinkedIn', icon: LinkedinIcon, run: () => window.open(site.links.linkedin, '_blank', 'noopener') },
      { group: 'Links', label: 'GitHub', icon: GithubIcon, run: () => window.open(site.links.github, '_blank', 'noopener') },
    ]
    if (site.cv) list.push({ group: 'Actions', label: 'Download CV', icon: FileText, run: () => window.open(asset(site.cv), '_blank') })
    return list
  }, [goTo, navigate, onToggleTheme, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((it) => `${it.label} ${it.hint ?? ''} ${it.group}`.toLowerCase().includes(q))
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setIndex(0), [query])

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [index])

  function run(item) {
    if (!item) return
    item.run()
    if (!item.keepOpen) onClose()
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(filtered[index])
    } else if (e.key === 'Escape') onClose()
  }

  let lastGroup = ''
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/30 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-rule bg-paper shadow-soft"
            initial={{ y: -12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -8, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-rule px-5">
              <Search className="size-5 text-ink-2" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Jump to a section or project…"
                className="h-14 flex-1 bg-transparent text-[1rem] outline-none placeholder:text-ink-2/70 focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={filtered[index] ? `palette-${index}` : undefined}
              />
              <kbd className="rounded-md border border-rule px-1.5 font-mono text-[0.7rem] text-ink-2">Esc</kbd>
            </div>
            <ul id="palette-list" ref={listRef} role="listbox" className="no-scrollbar max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-4 py-8 text-center text-ink-2">No matches. Try a project name or “contact”.</li>}
              {filtered.map((it, i) => {
                const header = it.group !== lastGroup
                lastGroup = it.group
                const Icon = it.icon
                return (
                  <li key={`${it.group}-${it.label}`}>
                    {header && <p className="px-3 pt-3 pb-1.5 font-mono text-[0.72rem] text-ink-2">{it.group}</p>}
                    <button
                      type="button"
                      id={`palette-${i}`}
                      data-index={i}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(it)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                        i === index ? 'bg-accent-soft text-ink' : 'text-ink-2'
                      }`}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{it.label}</span>
                      {it.hint && <span className="hidden truncate text-[0.8rem] text-ink-2 sm:inline">{it.hint}</span>}
                      {i === index &&
                        (it.group === 'Links' ? <ArrowUpRight className="size-4" /> : <CornerDownLeft className="size-4" />)}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
