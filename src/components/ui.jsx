import { motion, useReducedMotion } from 'framer-motion'

/* ------------------------------------------------------------------
   Small shared building blocks used across the site.
   ------------------------------------------------------------------ */

/** Fades content in once when it scrolls into view. */
export function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </M>
  )
}

/** Section wrapper: comment-style index, large heading, optional lede and action. */
export function Section({ id, index, title, lede, action, children, className = '' }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div className="max-w-2xl">
            {index && (
              <p className="font-mono text-[1.2rem] font-semibold tracking-tight text-accent md:text-[1.45rem]">
                <span className="text-ink-2">{'// '}</span>
                {index}
              </p>
            )}
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              {title}
            </h2>
            {lede && <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">{lede}</p>}
          </div>
          {action}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

/** Small rounded label for technologies and skills. */
export function Tag({ children, strong = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.8125rem] leading-6 ${
        strong ? 'border-accent/25 bg-accent-soft text-ink' : 'border-rule bg-paper/60 text-ink-2'
      } ${className}`}
    >
      {children}
    </span>
  )
}

/** Card with a soft glow that follows the cursor. */
export function SpotlightCard({ children, className = '', as: As = 'div', ...rest }) {
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <As
      onMouseMove={onMove}
      className={`spotlight rounded-2xl border border-rule bg-paper/70 shadow-soft backdrop-blur-sm transition-colors hover:border-accent/40 ${className}`}
      {...rest}
    >
      {children}
    </As>
  )
}

/** Shared button styles. */
export const btn = {
  primary:
    'group inline-flex items-center justify-center gap-2 rounded-full bg-gradient px-6 py-3 text-[0.95rem] font-medium text-white dark:text-[#0a1426] shadow-[0_8px_24px_-8px_var(--g2)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_var(--g2)] active:translate-y-0',
  secondary:
    'group inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper/70 px-6 py-3 text-[0.95rem] font-medium text-ink backdrop-blur transition-colors hover:border-accent/50 hover:text-accent',
  ghost:
    'group inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-ink transition-colors hover:text-accent',
  icon:
    'inline-flex size-11 items-center justify-center rounded-full border border-rule bg-paper/70 text-ink-2 backdrop-blur transition-colors hover:border-accent/50 hover:text-accent',
}
