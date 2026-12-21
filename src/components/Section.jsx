/**
 * Layout used by every content section: heading in a left rail
 * (sticky on desktop), content on the right.
 */
export default function Section({ id, title, lede, children }) {
  return (
    <section id={id} className="border-t border-rule py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[13rem_1fr] md:gap-14 md:px-8">
        <header className="self-start md:sticky md:top-28">
          <h2 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em]">{title}</h2>
          {lede && <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink-2">{lede}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

/** Small rounded label for technologies and skills. */
export function Tag({ children, strong = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[0.8125rem] leading-6 ${
        strong ? 'border-accent/30 bg-accent-soft text-ink' : 'border-rule text-ink-2'
      }`}
    >
      {children}
    </span>
  )
}

/** Shared button styles. */
export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-[0.95rem] font-medium text-paper transition-colors hover:bg-accent dark:hover:text-ink',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-lg border border-ink/20 px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent',
  ghost:
    'inline-flex items-center gap-1.5 rounded-md text-[0.9rem] font-medium text-ink transition-colors hover:text-accent',
  icon:
    'inline-flex size-10 items-center justify-center rounded-lg border border-rule text-ink-2 transition-colors hover:border-accent hover:text-accent',
}
