/**
 * Turns a path inside /public into a URL that works on GitHub Pages.
 *   asset('cv/my-cv.pdf') -> './cv/my-cv.pdf'
 * Full URLs (https://...) are returned unchanged.
 */
export function asset(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}
