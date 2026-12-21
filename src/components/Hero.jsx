import { Download, FileText, Mail, MapPin } from 'lucide-react'
import site from '../config/site'
import { asset } from '../lib/asset'
import PhasePortrait from './PhasePortrait'
import Avatar from './Avatar'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { btn } from './Section'

export default function Hero() {
  return (
    <section id="top" className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-1.5 text-[0.95rem] text-ink-2">
            <MapPin className="size-4" aria-hidden="true" />
            {site.location}
          </p>

          <h1 className="mt-5 text-[clamp(3rem,8vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.035em]">
            {site.firstName}
            <br />
            {site.lastName}
          </h1>

          <p className="mt-6 text-lg font-medium text-ink-2">{site.title}</p>

          <p className="mt-8 max-w-xl text-[clamp(1.35rem,2.4vw,1.7rem)] leading-snug font-medium tracking-[-0.01em]">
            {site.headline}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-2">{site.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={btn.primary}>
              View my projects
            </a>
            {site.cv ? (
              <a href={asset(site.cv)} download className={btn.secondary}>
                <Download className="size-4" aria-hidden="true" />
                Download my CV
              </a>
            ) : (
              <span className={`${btn.secondary} cursor-not-allowed opacity-60`} aria-disabled="true">
                <FileText className="size-4" aria-hidden="true" />
                CV coming soon
              </span>
            )}
          </div>

          <ul className="mt-8 flex gap-2" aria-label="Social links">
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer" className={btn.icon} aria-label="LinkedIn">
                <LinkedinIcon className="size-[1.1rem]" />
              </a>
            </li>
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer" className={btn.icon} aria-label="GitHub">
                <GithubIcon className="size-[1.1rem]" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={btn.icon} aria-label="Email">
                <Mail className="size-[1.1rem]" />
              </a>
            </li>
          </ul>
        </div>

        <figure>
          <div className="relative aspect-[10/9] overflow-hidden rounded-2xl border border-rule bg-paper">
            <PhasePortrait className="absolute inset-0" />
            <div className="absolute inset-0 grid place-items-center">
              <Avatar className="aspect-square w-[32%] min-w-28 border-[5px] border-paper shadow-[0_0_0_1px_var(--rule)]" />
            </div>
          </div>
          <figcaption className="mt-3 max-w-md text-[0.875rem] leading-relaxed text-ink-2">
            Phase portrait of a damped pendulum, one of the systems in my thesis. Every trajectory that starts inside
            the blue curve comes to rest at the center.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
