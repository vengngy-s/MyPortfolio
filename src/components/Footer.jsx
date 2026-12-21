import { Mail } from 'lucide-react'
import site from '../config/site'
import { useGoToSection } from '../lib/navigation'
import { NAV } from './Navbar'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Footer() {
  const goTo = useGoToSection()
  return (
    <footer className="border-t border-rule bg-paper/60 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:px-8">
        <div>
          <p className="flex items-center gap-2.5 font-semibold">
            <span className="grid size-9 place-items-center rounded-full bg-gradient text-[0.8rem] font-bold text-white">{site.initials}</span>
            {site.firstName} {site.lastName}
          </p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ink-2">{site.headline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[0.8rem] text-ink-2">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2">
            {NAV.map((n) => (
              <li key={n.id}>
                <button type="button" onClick={() => goTo(n.id)} className="text-[0.95rem] hover:text-accent">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[0.8rem] text-ink-2">Connect</p>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-accent">
                <LinkedinIcon className="size-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-accent">
                <GithubIcon className="size-4" /> GitHub
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-accent">
                <Mail className="size-4" /> Email
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 border-t border-rule px-5 py-6 text-[0.85rem] text-ink-2 md:px-8">
        <p>
          © {new Date().getFullYear()} {site.firstName} {site.lastName}
        </p>
        <p>
          Press <kbd className="rounded border border-rule px-1 font-mono text-[0.75rem]">Ctrl K</kbd> to search
        </p>
      </div>
    </footer>
  )
}
