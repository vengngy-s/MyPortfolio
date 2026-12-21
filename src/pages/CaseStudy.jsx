import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Lock, Target, Trophy } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import projects from '../data/projects'
import { useGoToSection } from '../lib/navigation'
import { ProjectVisual } from '../components/Projects'
import { GithubIcon } from '../components/BrandIcons'
import { Reveal, Tag, btn } from '../components/ui'

const ease = [0.22, 1, 0.36, 1]

export default function CaseStudy() {
  const { id } = useParams()
  const goTo = useGoToSection()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]

  useEffect(() => {
    document.title = project ? `${project.title} — Vengngy SEAN` : 'Project not found — Vengngy SEAN'
    return () => {
      document.title = 'Vengngy SEAN — Data Scientist'
    }
  }, [project])

  if (!project) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-start justify-center px-5 pt-28">
        <p className="font-mono text-accent">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">This project doesn’t exist.</h1>
        <p className="mt-3 text-ink-2">The link may be old or mistyped. All projects are listed on the home page.</p>
        <button type="button" onClick={() => goTo('projects')} className={`${btn.primary} mt-8`}>
          See all projects
        </button>
      </section>
    )
  }

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const steps = project.approach?.length ? project.approach : project.details

  const meta = [
    { term: 'Category', value: project.category },
    project.role && { term: 'Role', value: project.role },
    project.year && { term: 'Year', value: project.year },
    { term: 'Access', value: project.github || project.link ? 'Public' : project.private ? 'Internal, confidential' : 'Not yet public' },
  ].filter(Boolean)

  return (
    <article className="pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-[0.8rem] text-ink-2"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <button type="button" onClick={() => goTo('top')} className="hover:text-accent">
                home
              </button>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <button type="button" onClick={() => goTo('projects')} className="hover:text-accent">
                projects
              </button>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">
              {project.id}
            </li>
          </ol>
        </motion.nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.02] font-bold tracking-[-0.035em]"
            >
              {project.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2"
            >
              {project.summary}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className={btn.primary}>
                  <GithubIcon className="size-4" /> View repository
                </a>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className={btn.secondary}>
                  <ExternalLink className="size-4" aria-hidden="true" /> Open project
                </a>
              )}
              <button type="button" onClick={() => goTo('projects')} className={btn.secondary}>
                <ArrowLeft className="size-4" aria-hidden="true" /> All projects
              </button>
            </motion.div>
          </div>

          <motion.dl
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="self-end border-t border-rule"
          >
            {meta.map((m) => (
              <div key={m.term} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5">
                <dt className="font-mono text-[0.8rem] text-ink-2">{m.term}</dt>
                <dd className="text-[0.95rem]">{m.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5">
              <dt className="font-mono text-[0.8rem] text-ink-2">Stack</dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="group mt-14 overflow-hidden rounded-[2rem] border border-rule shadow-soft"
        >
          <ProjectVisual project={project} className="aspect-[16/9] md:aspect-[21/9]" artClassName="p-8 md:p-14" />
        </motion.div>

        <div className="mx-auto mt-20 max-w-3xl space-y-20">
          <Reveal as="section">
            <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
              <Target className="size-5 text-accent" aria-hidden="true" /> The problem
            </h2>
            <blockquote className="mt-6 border-l-2 border-transparent pl-6 text-[1.2rem] leading-relaxed [border-image:linear-gradient(var(--g1),var(--g3))_1]">
              {project.problem || project.summary}
            </blockquote>
          </Reveal>

          <section>
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">Approach</h2>
            </Reveal>
            <ol className="relative mt-8 space-y-4">
              {steps.map((s, i) => (
                <Reveal as="li" key={s} delay={0.05 * i} className="flex gap-5 rounded-2xl border border-rule bg-paper/70 p-5 backdrop-blur-sm">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient font-mono text-[0.85rem] font-semibold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-ink-2">{s}</p>
                </Reveal>
              ))}
            </ol>
          </section>

          {project.outcome && (
            <Reveal as="section">
              <div className="relative overflow-hidden rounded-3xl p-8 text-white md:p-10">
                <div className="absolute inset-0 bg-gradient" aria-hidden="true" />
                <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
                <h2 className="relative flex items-center gap-3 text-2xl font-semibold tracking-tight">
                  <Trophy className="size-5" aria-hidden="true" /> Outcome
                </h2>
                <p className="relative mt-4 text-[1.15rem] leading-relaxed text-white/90">{project.outcome}</p>
              </div>
            </Reveal>
          )}

          {project.private && !project.github && (
            <Reveal>
              <p className="flex items-start gap-3 rounded-2xl border border-rule bg-paper-2/70 p-5 text-[0.95rem] text-ink-2">
                <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                This was internal work for my employer. Code, data and results are confidential, so this page describes the
                approach without company details or figures.
              </p>
            </Reveal>
          )}
        </div>

        <nav aria-label="More projects" className="mt-24 grid gap-4 border-t border-rule pt-10 sm:grid-cols-2">
          {[
            { p: prev, label: 'Previous', icon: ArrowLeft, align: 'text-left' },
            { p: next, label: 'Next', icon: ArrowRight, align: 'sm:text-right' },
          ].map(({ p, label, icon: Icon, align }) => (
            <Link
              key={label}
              to={`/projects/${p.id}`}
              className={`group spotlight rounded-3xl border border-rule bg-paper/70 p-6 transition-colors hover:border-accent/40 ${align}`}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
            >
              <span className={`inline-flex items-center gap-2 font-mono text-[0.8rem] text-ink-2 ${label === 'Next' ? 'sm:flex-row-reverse' : ''}`}>
                <Icon className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                {label} project
              </span>
              <p className="mt-2 text-lg leading-snug font-semibold group-hover:text-accent">{p.title}</p>
              <p className="mt-1 text-[0.9rem] text-ink-2">{p.category}</p>
            </Link>
          ))}
        </nav>

        <div className="mt-8 text-center">
          <button type="button" onClick={() => goTo('contact')} className={btn.ghost}>
            Have a similar problem? Let’s talk <ArrowUpRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
