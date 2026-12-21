import { useEffect, useState } from 'react'

/**
 * Returns the id of the section being read, for the navbar highlight.
 * A section becomes active as soon as its top (the "// 03 — skills" label)
 * scrolls above a line 40% down the screen, and stays active until the next
 * section passes that line. At the very bottom of the page the last section wins.
 */
export function useActiveSection(ids, routeKey) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let raf = 0

    function update() {
      raf = 0
      const line = window.innerHeight * 0.4
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) {
        const last = [...ids].reverse().find((id) => document.getElementById(id))
        if (last) current = last
      }
      setActive((prev) => (prev === current ? prev : current))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    // run once the page for this route has rendered
    const first = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, routeKey])

  return active
}
