import site from '../config/site'
import { asset } from '../lib/asset'

/** Profile photo, or initials until a photo is set in site.js. */
export default function Avatar({ className = '' }) {
  if (site.photo) {
    return (
      <img
        src={asset(site.photo)}
        alt={`${site.firstName} ${site.lastName}`}
        className={`rounded-full object-cover ${className}`}
        width="320"
        height="320"
        loading="eager"
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={`${site.firstName} ${site.lastName}`}
      className={`grid place-items-center rounded-full bg-ink font-semibold tracking-tight text-paper ${className}`}
    >
      <span className="text-[clamp(1.75rem,4vw,2.75rem)]">{site.initials}</span>
    </div>
  )
}
