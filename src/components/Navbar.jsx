import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import site from '../config/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useGoToSection } from '../lib/navigation'

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const IDS = [...NAV.map((n) => n.id), 'achievements']

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeRaw = useActiveSection(IDS, pathname)
  const active = !onHome ? (pathname.startsWith('/projects') ? 'projects' : '') : activeRaw === 'achievements' ? 'education' : activeRaw
  const goTo = useGoToSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const go = (id) => {
    setOpen(false)
    goTo(id)
  }
  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-5 md:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border px-2.5 pl-3 transition-all duration-300 md:h-16 ${
          scrolled || open || !onHome
            ? 'border-rule bg-[var(--glass)] shadow-soft backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <button type="button" onClick={() => go('top')} className="flex items-center gap-2.5 rounded-full font-semibold tracking-tight">
          <span className="grid size-9 place-items-center rounded-full bg-gradient text-[0.8rem] font-bold text-white">
            {site.initials}
          </span>
          <span className="hidden sm:inline">
            {site.firstName} {site.lastName}
          </span>
        </button>

        <ul className="hidden items-center lg:flex">
          {NAV.map((item) => (
            <li key={item.id} className="relative">
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-accent-soft"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <button
                type="button"
                onClick={() => go(item.id)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.9rem] transition-colors ${
                  active === item.id ? 'text-accent' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-full border border-rule px-3 py-1.5 text-[0.85rem] text-ink-2 transition-colors hover:border-accent/50 hover:text-ink md:inline-flex"
            aria-label="Search the site"
          >
            <Search className="size-4" aria-hidden="true" />
            Search
            <kbd className="rounded-md border border-rule px-1.5 font-mono text-[0.7rem]">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex size-10 items-center justify-center rounded-full text-ink-2 hover:bg-paper-2 hover:text-ink md:hidden"
            aria-label="Search the site"
          >
            <Search className="size-[1.1rem]" />
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex size-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <ThemeIcon className="size-[1.1rem]" />
              </motion.span>
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-paper-2 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-rule bg-[var(--glass)] p-3 shadow-soft backdrop-blur-xl lg:hidden"
          >
            <ul>
              {[...NAV.slice(0, -1), { id: 'achievements', label: 'Achievements' }, NAV[NAV.length - 1]].map((item, i) => (
                <motion.li key={item.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-lg ${
                      active === item.id ? 'bg-accent-soft text-accent' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
