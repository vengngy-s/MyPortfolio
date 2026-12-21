import { Award, ExternalLink, FileText } from 'lucide-react'
import { achievements, certificates } from '../data/certificates'
import { asset } from '../lib/asset'
import Section from './Section'

export default function Certificates() {
  return (
    <Section
      id="achievements"
      title="Certifications & achievements"
      lede="Research, exchanges, certificates and events."
    >
      <ol className="border-t border-rule">
        {achievements.map((a) => (
          <li key={a.title} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[6rem_1fr_auto] sm:items-baseline">
            <p className="text-[0.95rem] font-semibold text-ink-2 tabular-nums">{a.year}</p>
            <div>
              <h3 className="font-semibold leading-snug">{a.title}</h3>
              {a.detail && <p className="mt-1 text-[0.95rem] text-ink-2">{a.detail}</p>}
            </div>
            <p className="text-[0.85rem] text-accent">{a.type}</p>
          </li>
        ))}
      </ol>

      {certificates.length > 0 && (
        <>
          <h3 className="mt-14 text-lg font-semibold">Certificates</h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {certificates.map((c) => (
              <li key={c.title} className="flex flex-col overflow-hidden rounded-xl border border-rule">
                {c.image ? (
                  <a href={asset(c.pdf || c.image)} target="_blank" rel="noreferrer" className="block bg-paper-2">
                    <img src={asset(c.image)} alt={`${c.title} certificate`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  </a>
                ) : (
                  <div className="grid aspect-[4/3] place-items-center bg-paper-2 text-accent">
                    <Award className="size-10" aria-hidden="true" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h4 className="font-semibold leading-snug">{c.title}</h4>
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
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
