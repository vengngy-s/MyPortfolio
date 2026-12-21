/**
 * Fixed page background: a faint measurement grid and two slowly drifting
 * blurred gradient glows. Purely decorative and GPU-cheap (CSS transforms only).
 */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-[20vh] -left-[10vw] size-[60vw] max-w-[820px] rounded-full opacity-[0.18] blur-[110px] dark:opacity-[0.22]"
        style={{ background: 'var(--g1)', animation: 'drift-a 26s ease-in-out infinite' }}
      />
      <div
        className="absolute top-[10vh] -right-[15vw] size-[55vw] max-w-[760px] rounded-full opacity-[0.14] blur-[120px] dark:opacity-[0.18]"
        style={{ background: 'var(--g3)', animation: 'drift-b 32s ease-in-out infinite' }}
      />
      <div
        className="absolute top-[55vh] left-[30vw] size-[40vw] max-w-[600px] rounded-full opacity-[0.1] blur-[120px] dark:opacity-[0.14]"
        style={{ background: 'var(--g2)', animation: 'drift-a 38s ease-in-out infinite reverse' }}
      />
    </div>
  )
}
