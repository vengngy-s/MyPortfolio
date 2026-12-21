import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, ExternalLink, GraduationCap, Plane } from 'lucide-react'
import { Link } from 'react-router-dom'
import { education, researchInterests, thesis } from '../data/education'
import ProjectArt from './ProjectArt'
import { Reveal, Section, Tag, btn } from './ui'

/**
 * Education timeline (from data/education.js, newest first) followed by the
 * thesis highlight. The line fills with the gradient as you scroll.
 */
export default function Education() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <Section id="education" index="05 — education & research" title="Study, exchange and research." lede="Degrees in Cambodia, research in Belgium and an exchange in Japan.">
      <div ref={ref} className="relative pl-8 md:pl-12">
        {/* line sits at 7.5px (mobile) / 11.5px (desktop); dots are centered on it */}
        <div className="absolute top-3 bottom-3 left-[7px] w-px bg-rule md:left-[11px]" aria-hidden="true" />
        <motion.div
          className="absolute top-3 bottom-3 left-[7px] w-px origin-top bg-gradient md:left-[11px]"
          style={{ scaleY: fill }}
          aria-hidden="true"
        />

        <ol className="space-y-9">
          {education.map((e, i) => {
            const Icon = e.kind === 'exchange' ? Plane : GraduationCap
            return (
              <li key={e.title} className="relative">
                <span
                  className="absolute top-[9px] left-[calc(-2rem+7.5px)] size-[11px] -translate-x-1/2 rounded-full border-2 border-accent bg-paper md:top-[7px] md:left-[calc(-3rem+11.5px)] md:size-[13px]"
                  aria-hidden="true"
                />
                <Reveal delay={0.05 * i}>
                  <div className="grid gap-x-8 gap-y-1 md:grid-cols-[4.5rem_1fr]">
                    <span className="font-mono text-[0.9rem] leading-[1.7rem] text-accent">{e.year}</span>
                    <div>
                      <h3 className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="text-[1.15rem] leading-[1.7rem] font-semibold">{e.title}</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.75rem] font-normal text-accent">
                          <Icon className="size-3" aria-hidden="true" />
                          {e.kind === 'exchange' ? 'Exchange' : 'Degree'}
                        </span>
                      </h3>
                      <p className="mt-1 text-ink-2">{e.institutions.join(' · ')}</p>
                      {e.note && <p className="mt-1.5 max-w-[68ch] text-[0.92rem] leading-relaxed text-ink-2/90">{e.note}</p>}
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>

      <Reveal className="mt-16">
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
