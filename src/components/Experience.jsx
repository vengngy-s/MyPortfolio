import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import experience from '../data/experience'
import { Reveal, Section, SpotlightCard, Tag } from './ui'

/**
 * Timeline: the vertical line fills with the signature gradient as you scroll.
 * Entries come from data/experience.js.
 */
export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <Section
      id="experience"
      index="02 — experience"
      title="Where I apply data science."
      lede="My current role and what it involves day to day."
    >
      <div ref={ref} className="relative pl-8 md:pl-12">
        <div className="absolute top-2 bottom-2 left-[7px] w-px bg-rule md:left-[11px]" aria-hidden="true" />
        <motion.div
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient md:left-[11px]"
          style={{ scaleY: fill }}
          aria-hidden="true"
        />

        <ol className="space-y-8">
          {experience.map((job, i) => (
            <li key={i} className="relative">
              <span className="absolute top-7 -left-8 grid size-[15px] place-items-center rounded-full bg-gradient ring-[6px] ring-paper md:-left-12 md:size-[23px]" aria-hidden="true">
                <Briefcase className="hidden size-3 text-white md:block" />
              </span>
              <Reveal>
                <SpotlightCard className="p-7 md:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="text-[clamp(1.5rem,3vw,2rem)] leading-tight font-semibold tracking-[-0.02em]">{job.role}</h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-2">
                        <span>{job.organization}</span>
                        {job.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {job.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.8rem] text-accent">
                      {job.period || 'Current'}
                    </span>
                  </div>
                  {job.summary && <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{job.summary}</p>}

                  <ul className="mt-7 grid gap-3 md:grid-cols-2">
                    {job.highlights.map((h, k) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * k, duration: 0.45 }}
                        className="flex gap-3 rounded-xl border border-rule/70 bg-paper-2/60 px-4 py-3 text-[0.95rem] leading-relaxed text-ink-2"
                      >
                        <span className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-gradient" aria-hidden="true" />
                        {h}
                      </motion.li>
                    ))}
                  </ul>

                  {job.tags?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.tags.map((t) => (
                        <Tag key={t} strong>
                          {t}
                        </Tag>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            </li>
          ))}

        </ol>
      </div>
    </Section>
  )
}
