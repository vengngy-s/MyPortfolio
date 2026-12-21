import { Award, ExternalLink, FileText, FlaskConical, Mic, Plane, Presentation, Trophy } from 'lucide-react'
import { achievements, certificates } from '../data/certificates'
import { asset } from '../lib/asset'
import { Reveal, Section, SpotlightCard } from './ui'

const TYPE_ICON = { Research: FlaskConical, Exchange: Plane, Academic: Trophy, Workshop: Presentation, Conference: Mic }

export default function Certificates() {
  return (
    <Section id="achievements" index="06 — achievements" title="Certifications & achievements." lede="Research, exchanges, certificates and events.">
      <ol className="grid gap-4 md:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = TYPE_ICON[a.type] ?? Award
          return (
            <Reveal as="li" key={a.title} delay={0.06 * i}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-[0.8rem] text-accent">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {a.type}
                  </span>
                  <span className="font-mono text-[0.85rem] text-ink-2">{a.year}</span>
                </div>
                <h3 className="mt-5 leading-snug font-semibold">{a.title}</h3>
                {a.detail && <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-2">{a.detail}</p>}
              </SpotlightCard>
            </Reveal>
          )
        })}
      </ol>

      {certificates.length > 0 && (
        <>
          <Reveal>
            <h3 className="mt-16 text-2xl font-semibold tracking-tight">Certificates</h3>
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {certificates.map((c, i) => (
              <Reveal as="li" key={c.title} delay={0.05 * i}>
                <SpotlightCard className="group flex h-full flex-col overflow-hidden">
                  {c.image ? (
                    <a href={asset(c.pdf || c.image)} target="_blank" rel="noreferrer" className="block overflow-hidden bg-paper-2">
                      <img
                        src={asset(c.image)}
                        alt={`${c.title} certificate`}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </a>
                  ) : (
                    <div className="grid aspect-[4/3] place-items-center bg-paper-2 text-accent">
                      <Award className="size-10" aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="leading-snug font-semibold">{c.title}</h4>
                    <p className="mt-1 text-[0.9rem] text-ink-2">
                      {c.issuer}
                      {c.year && `, ${c.year}`}
                    </p>
                    <div className="mt-auto flex gap-4 pt-4 text-[0.9rem]">
                      {c.pdf && (
                        <a href={asset(c.pdf)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                          <FileText className="size-4" aria-hidden="true" /> PDF
                        </a>
                      )}
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                          <ExternalLink className="size-4" aria-hidden="true" /> Verify
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
