import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Types each phrase, pauses, deletes it, then moves to the next one.
 * With reduced motion it simply shows the first phrase.
 */
export default function TypeWriter({ phrases, typeMs = 70, deleteMs = 35, holdMs = 1800, className = '' }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const full = phrases[i % phrases.length]
    let t
    if (!deleting && text === full) t = setTimeout(() => setDeleting(true), holdMs)
    else if (deleting && text === '') {
      setDeleting(false)
      setI((n) => n + 1)
    } else {
      t = setTimeout(
        () => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)),
        deleting ? deleteMs : typeMs,
      )
    }
    return () => clearTimeout(t)
  }, [text, deleting, i, phrases, typeMs, deleteMs, holdMs, reduce])

  const shown = reduce ? phrases[0] : text
  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">
        {shown}
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] bg-accent" style={{ animation: 'blink 1s steps(1) infinite' }} />
      </span>
    </span>
  )
}
