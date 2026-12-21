import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Lock, X } from 'lucide-react'
import { asset } from '../lib/asset'
import ProjectArt from './ProjectArt'
import { GithubIcon } from './BrandIcons'
import { Tag, btn } from './Section'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-rule bg-paper sm:rounded-2xl"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-rule bg-paper-2">
          {project.image ? (
            <img src={asset(project.image)} alt="" className="aspect-[16/7] w-full object-cover" />
          ) : (
            <ProjectArt type={project.art} className="mx-auto aspect-[16/7] w-full max-w-md p-4" />
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-lg bg-paper text-ink-2 hover:text-ink"
            aria-label="Close project details"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[0.875rem] font-medium text-accent">{project.category}</p>
          <h3 id="project-title" className="mt-1 text-2xl leading-tight font-semibold tracking-[-0.015em]">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-ink-2">{project.summary}</p>

          <h4 className="mt-7 font-semibold">What I did</h4>
          <ul className="mt-3 space-y-2.5">
            {project.details.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed text-ink-2">
                <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>

          <h4 className="mt-7 font-semibold">Technologies</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t} strong>
                {t}
              </Tag>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className={btn.primary}>
                <GithubIcon className="size-4" />
                View repository
              </a>
            )}
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className={btn.secondary}>
                <ExternalLink className="size-4" aria-hidden="true" />
                Open project
              </a>
            )}
            {!project.github && !project.link && (
              <p className="inline-flex items-center gap-2 text-[0.9rem] text-ink-2">
                <Lock className="size-4" aria-hidden="true" />
                {project.private
                  ? 'Internal work. Code and data are confidential.'
                  : 'Code and paper will be linked here when public.'}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
