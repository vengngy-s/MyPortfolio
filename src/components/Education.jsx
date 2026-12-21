import { ExternalLink, GraduationCap, Plane } from 'lucide-react'
import { education, researchInterests, thesis } from '../data/education'
import Section, { Tag, btn } from './Section'

export default function Education() {
  return (
    <Section id="education" title="Education & research" lede="Degrees, international exchanges and my thesis.">
      <ol className="border-t border-rule">
        {education.map((e) => {
          const Icon = e.kind === 'exchange' ? Plane : GraduationCap
          return (
            <li key={e.title} className="grid gap-x-8 gap-y-2 border-b border-rule py-6 sm:grid-cols-[6rem_1fr]">
              <p className="text-[0.95rem] font-semibold text-ink-2 tabular-nums">{e.year}</p>
              <div>
                <h3 className="flex items-start gap-2.5 text-lg leading-snug font-semibold">
                  <Icon className="mt-1 size-4 shrink-0 text-accent" aria-label={e.kind === 'exchange' ? 'Exchange' : 'Degree'} />
                  {e.title}
                </h3>
                <ul className="mt-1.5 pl-[1.6rem]">
                  {e.institutions.map((inst) => (
                    <li key={inst} className="text-ink-2">
                      {inst}
                    </li>
                  ))}
                </ul>
                {e.note && <p className="mt-2 max-w-[65ch] pl-[1.6rem] text-[0.95rem] leading-relaxed text-ink-2">{e.note}</p>}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="mt-14 grid gap-10 xl:grid-cols-[1.6fr_1fr]">
        <article className="rounded-xl border border-rule bg-paper-2 p-6 md:p-8">
          <p className="text-[0.875rem] font-medium text-accent">{thesis.context}</p>
          <h3 className="mt-2 text-xl leading-snug font-semibold tracking-[-0.01em] md:text-[1.4rem]">{thesis.title}</h3>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-ink-2">{thesis.abstract}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {thesis.keywords.map((k) => (
              <Tag key={k} strong>
                {k}
              </Tag>
            ))}
          </div>
          {thesis.link && (
            <a href={thesis.link} target="_blank" rel="noreferrer" className={`${btn.secondary} mt-6`}>
              <ExternalLink className="size-4" aria-hidden="true" />
              Read the thesis
            </a>
          )}
        </article>

        <div>
          <h3 className="text-lg font-semibold">Research interests</h3>
          <ul className="mt-4 space-y-2.5">
            {researchInterests.map((r) => (
              <li key={r} className="flex gap-3 text-ink-2">
                <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
