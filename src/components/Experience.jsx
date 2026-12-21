import { MapPin } from 'lucide-react'
import experience from '../data/experience'
import Section, { Tag } from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" lede="Where I apply data science day to day.">
      <ol className="space-y-14">
        {experience.map((job, i) => (
          <li key={i} className="relative">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-[-0.015em]">{job.role}</h3>
              {job.period && <p className="text-[0.95rem] text-ink-2 tabular-nums">{job.period}</p>}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-2">
              <span>{job.organization}</span>
              {job.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {job.location}
                </span>
              )}
            </p>
            {job.summary && <p className="mt-5 max-w-[65ch] text-lg leading-relaxed">{job.summary}</p>}

            <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-3 leading-relaxed text-ink-2">
                  <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>

            {job.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}
