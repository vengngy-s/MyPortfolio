import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * The site uses the URL hash for pages (#/projects/...), so in-page section
 * links cannot be plain "#about" anchors. useGoToSection() scrolls to a
 * section on the home page, navigating home first when needed.
 */
export function scrollToId(id, smooth = true) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  return true
}

export function useGoToSection() {
  const navigate = useNavigate()
  const location = useLocation()
  return useCallback(
    (id) => {
      if (location.pathname === '/') scrollToId(id)
      else navigate('/', { state: { scrollTo: id } })
    },
    [location.pathname, navigate],
  )
}
