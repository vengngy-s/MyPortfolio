import { useEffect, useState } from 'react'

/** Returns the id of the section currently in view, for the navbar highlight. */
export function useActiveSection(ids, routeKey) {
  const [active, setActive] = useState('')

  useEffect(() => {
    setActive('')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    // wait a frame so the page for this route has rendered its sections
    const raf = requestAnimationFrame(() => {
      ;[...ids, 'top'].forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      })
    })
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [ids, routeKey])

  return active
}
