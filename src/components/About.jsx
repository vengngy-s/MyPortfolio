import site from '../config/site'
import journey from '../data/journey'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About me" lede="Background, focus and the path so far.">
      <div className="grid gap-12 xl:grid-cols-[1.4fr_1fr]">
        <div className="max-w-[65ch] space-y-5 leading-relaxed">
          {site.about.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-lg' : 'text-ink-2'}>
              {p}
            </p>
          ))}

          <h3 className="pt-6 text-lg font-semibold">What I work on</h3>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {site.focusAreas.map((f) => (
              <li key={f} className="flex gap-3 text-ink-2">
                <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Journey</h3>
          <ol className="relative mt-5 border-l border-rule">
            {journey.map((j, i) => (
              <li key={i} className="relative pb-6 pl-6 last:pb-0">
                <span
                  className={`absolute top-[0.45rem] -left-[5px] size-[9px] rounded-full border-2 ${
                    j.year === 'Now' ? 'border-accent bg-accent' : 'border-ink-2 bg-paper'
                  }`}
                  aria-hidden="true"
                />
                <p className="text-[0.85rem] font-semibold text-accent tabular-nums">{j.year}</p>
                <p className="mt-0.5 text-[0.95rem] leading-snug">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
