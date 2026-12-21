import skills from '../data/skills'

/** Two rows of skills scrolling in opposite directions. Pauses on hover. */
export default function TechMarquee() {
  const all = skills.flatMap((g) => g.items)
  const half = Math.ceil(all.length / 2)
  const rows = [all.slice(0, half), all.slice(half)]

  return (
    <section aria-label="Technologies I use" className="relative border-y border-rule bg-paper-2/50 py-7 backdrop-blur-sm">
      <div
        className="space-y-3 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        }}
      >
        {rows.map((row, r) => (
          <div key={r} className="marquee flex">
            <ul
              className="marquee-track flex shrink-0 gap-3 pr-3"
              style={{ '--marquee-duration': `${46 + r * 8}s`, animationDirection: r ? 'reverse' : 'normal' }}
            >
              {[...row, ...row].map((s, i) => (
                <li
                  key={i}
                  aria-hidden={i >= row.length}
                  className="flex items-center gap-2 rounded-full border border-rule bg-paper px-4 py-1.5 text-[0.9rem] whitespace-nowrap text-ink-2"
                >
                  <span className="size-1.5 rounded-full bg-gradient" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
