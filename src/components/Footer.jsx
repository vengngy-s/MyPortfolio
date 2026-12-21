import { Mail } from 'lucide-react'
import site from '../config/site'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-[0.9rem] text-ink-2 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {site.firstName} {site.lastName}. Built with React, Vite and Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent">
            <LinkedinIcon className="size-[1.1rem]" />
          </a>
          <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent">
            <GithubIcon className="size-[1.1rem]" />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="hover:text-accent">
            <Mail className="size-[1.1rem]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
