import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, FileText, Mail, MapPin } from 'lucide-react'
import site from '../config/site'
import { asset } from '../lib/asset'
import { useGoToSection } from '../lib/navigation'
import PhasePortrait from './PhasePortrait'
import Avatar from './Avatar'
import TypeWriter from './TypeWriter'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { btn } from './ui'

const ease = [0.22, 1, 0.36, 1]
const item = (i) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay: 0.15 + i * 0.08 },
})

/** Live count of simulated trajectories that reached rest. */
function RestCounter({ statsRef }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setN(statsRef.current.settled), 400)
    return () => clearInterval(t)
  }, [statsRef])
  return <span className="font-mono tabular-nums">{n.toLocaleString('en-US')}</span>
}

export default function Hero() {
  const goTo = useGoToSection()
  const reduce = useReducedMotion()
  const statsRef = useRef({ settled: 0 })
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const figureY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const figureOpacity = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0.3])

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center pt-28 pb-16 md:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <motion.p
            {...item(0)}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-rule bg-paper/70 py-1.5 pr-4 pl-3 text-[0.85rem] text-ink-2 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-g3 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-g3" />
            </span>
            {site.status}
            <span className="hidden text-rule sm:inline">|</span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <MapPin className="size-3.5" aria-hidden="true" />
              {site.location}
            </span>
          </motion.p>

          <motion.h1
            {...item(1)}
            className="mt-6 text-[clamp(3.25rem,9vw,6.25rem)] leading-[0.92] font-bold tracking-[-0.045em]"
          >
            <span className="block">{site.firstName}</span>
            <span className="text-gradient block pb-2">{site.lastName}</span>
          </motion.h1>

          <motion.p {...item(2)} className="mt-5 min-h-[1.6em] font-mono text-[clamp(1rem,2vw,1.2rem)] text-ink-2">
            <span className="text-g3">❯</span> <TypeWriter phrases={site.typingTitles} className="text-ink" />
          </motion.p>

          <motion.p
            {...item(3)}
            className="mt-7 max-w-xl text-[clamp(1.3rem,2.3vw,1.6rem)] leading-snug font-medium tracking-[-0.015em]"
          >
            {site.headline}
          </motion.p>
          <motion.p {...item(4)} className="mt-4 max-w-xl leading-relaxed text-ink-2">
            {site.intro}
          </motion.p>

          <motion.div {...item(5)} className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => goTo('projects')} className={btn.primary}>
              View my projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            {site.cv ? (
              <a href={asset(site.cv)} download className={btn.secondary}>
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            ) : (
              <span className={`${btn.secondary} cursor-not-allowed opacity-60 hover:border-rule hover:text-ink`} aria-disabled="true">
                <FileText className="size-4" aria-hidden="true" />
                CV coming soon
              </span>
            )}
            <ul className="flex gap-2 sm:ml-1" aria-label="Social links">
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer" className={btn.icon} aria-label="LinkedIn">
                  <LinkedinIcon className="size-[1.05rem]" />
                </a>
              </li>
              <li>
                <a href={site.links.github} target="_blank" rel="noreferrer" className={btn.icon} aria-label="GitHub">
                  <GithubIcon className="size-[1.05rem]" />
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={btn.icon} aria-label="Email">
                  <Mail className="size-[1.05rem]" />
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.figure
          style={{ y: figureY, opacity: figureOpacity }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="relative"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-rule bg-paper/60 shadow-soft backdrop-blur-sm sm:aspect-[10/9]">
            <PhasePortrait className="absolute inset-0" statsRef={statsRef} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="relative w-[36%] min-w-28">
                <div className="absolute -inset-8 rounded-full bg-g2/20 blur-2xl" />
                <div
                  className="absolute -inset-[5px] rounded-full"
                  style={{
                    background: 'conic-gradient(from 0deg, var(--g1), var(--g2), var(--g3), var(--g1))',
                    animation: 'spin-slow 10s linear infinite',
                  }}
                />
                <Avatar className="relative aspect-square w-full border-[5px] border-paper" />
              </div>
            </div>
          </div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6, ease }}
            className="absolute top-6 -left-2 rounded-2xl border border-rule bg-[var(--glass)] px-4 py-2.5 font-mono text-[0.78rem] leading-relaxed shadow-soft backdrop-blur-md sm:-left-6"
          >
            <span className="text-ink-2">θ′ = </span>ω
            <br />
            <span className="text-ink-2">ω′ = </span>−sin θ − bω
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.15, duration: 0.6, ease }}
            className="absolute -right-2 bottom-20 rounded-2xl border border-rule bg-[var(--glass)] px-4 py-2.5 shadow-soft backdrop-blur-md sm:-right-5"
          >
            <p className="text-[0.75rem] text-ink-2">Trajectories at rest</p>
            <p className="text-gradient text-xl font-semibold">
              <RestCounter statsRef={statsRef} />
            </p>
          </motion.div>

          <figcaption className="mt-4 max-w-md text-[0.875rem] leading-relaxed text-ink-2">
            Phase portrait of a damped pendulum, one of the systems in my thesis. Every trajectory that starts inside the
            blue curve comes to rest at the center.
          </figcaption>
        </motion.figure>
      </div>

      <motion.button
        type="button"
        onClick={() => goTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[0.75rem] text-ink-2 hover:text-accent xl:flex"
        aria-label="Scroll to About"
      >
        <span className="font-mono">scroll</span>
        <motion.span animate={reduce ? {} : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.button>
    </section>
  )
}
