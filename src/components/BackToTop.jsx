import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

/** Floating button with a ring that shows how far down the page you are. */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
          className="fixed right-5 bottom-5 z-30 grid size-12 place-items-center rounded-full border border-rule bg-[var(--glass)] text-ink shadow-soft backdrop-blur-md transition-colors hover:text-accent"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="ttg" x1="0" x2="1">
                <stop offset="0" stopColor="var(--g1)" />
                <stop offset="1" stopColor="var(--g3)" />
              </linearGradient>
            </defs>
            <motion.circle cx="24" cy="24" r="22" fill="none" stroke="url(#ttg)" strokeWidth="2" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
