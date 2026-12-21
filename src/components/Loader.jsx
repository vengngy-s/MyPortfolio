import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import site from '../config/site'

/** Brief intro screen shown while fonts load (max ~0.9 s). */
export default function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const min = new Promise((r) => setTimeout(r, 350))
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const cap = new Promise((r) => setTimeout(r, 900))
    Promise.race([Promise.all([min, fonts]), cap]).then(() => setDone(true))
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-paper"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <motion.span
            className="grid size-14 place-items-center rounded-xl bg-ink text-lg font-bold text-paper"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {site.initials}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
