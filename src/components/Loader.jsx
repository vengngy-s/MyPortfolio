import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import site from '../config/site'

/** Brief intro screen while fonts load (max ~1 s). */
export default function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const min = new Promise((r) => setTimeout(r, 650))
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const cap = new Promise((r) => setTimeout(r, 1100))
    Promise.race([Promise.all([min, fonts]), cap]).then(() => setDone(true))
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-paper"
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.span
              className="grid size-16 place-items-center rounded-2xl bg-brand text-xl font-bold text-white shadow-[0_12px_40px_-10px_var(--brand)]"
              initial={{ scale: 0.8, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {site.initials}
            </motion.span>
            <div className="h-[3px] w-28 overflow-hidden rounded-full bg-rule">
              <motion.div
                className="h-full bg-gradient"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
