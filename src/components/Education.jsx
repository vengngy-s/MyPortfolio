import { ArrowUpRight, ExternalLink, GraduationCap, Plane } from 'lucide-react'
import { Link } from 'react-router-dom'
import { education, researchInterests, thesis } from '../data/education'
import ProjectArt from './ProjectArt'
import { Reveal, Section, SpotlightCard, Tag, btn } from './ui'

export default function Education() {
  return (
    <Section id="education" index="05 — education & research" title="Study, exchange and research." lede="Degrees in Cambodia, research in Belgium and an exchange in Japan.">
      <div className="grid gap-4 sm:grid-cols-2">
        {education.map((e, i) => {
          const Icon = e.kind === 'exchange' ? Plane : GraduationCap
          return (
            <Reveal key={e.title} delay={0.05 * i}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-[1.1rem]" aria-label={e.kind === 'exchange' ? 'Exchange' : 'Degree'} />
                  </span>
                  <span className="font-mono text-[0.85rem] text-ink-2">{e.year}</span>
                </div>
                <h3 className="mt-5 text-lg leading-snug font-semibold">{e.title}</h3>
                <ul className="mt-2">
                  {e.institutions.map((inst) => (
                    <li key={inst} className="text-[0.95rem] text-ink-2">
                      {inst}
                    </li>
                  ))}
                </ul>
                {e.note && <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">{e.note}</p>}
              </SpotlightCard>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="mt-6">
        <article className="relative overflow-hidden rounded-[2rem] border border-rule bg-paper/70 shadow-soft backdrop-blur-sm">
          <div className="grid lg:grid-cols-[1.4fr_1fr]">
            <div className="p-7 md:p-10">
              <p className="font-mono text-[0.8rem] text-accent">{thesis.context}</p>
              <h3 className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] leading-snug font-semibold tracking-[-0.02em]">{thesis.title}</h3>
              <p className="mt-5 max-w-[64ch] leading-relaxed text-ink-2">{thesis.abstract}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {thesis.keywords.map((k) => (
                  <Tag key={k} strong>
                    {k}
                  </Tag>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/projects/thesis-roa" className={btn.primary}>
                  Read the case study <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                {thesis.link && (
                  <a href={thesis.link} target="_blank" rel="noreferrer" className={btn.secondary}>
                    <ExternalLink className="size-4" aria-hidden="true" /> Read the thesis
                  </a>
                )}
              </div>
            </div>
            <div className="relative border-t border-rule bg-paper-2/60 p-7 md:p-10 lg:border-t-0 lg:border-l">
              <ProjectArt type="phase" className="mx-auto w-full max-w-sm" />
              <h4 className="mt-6 font-semibold">Research interests</h4>
              <ul className="mt-3 space-y-2">
                {researchInterests.map((r) => (
                  <li key={r} className="flex gap-3 text-[0.95rem] text-ink-2">
                    <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-gradient" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  )
}
