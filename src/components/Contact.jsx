import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import site from '../config/site'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import Section, { btn } from './Section'

const field =
  'mt-1.5 w-full rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-ink placeholder:text-ink-2/60 transition-colors focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/25'

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  async function onSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))

    // Option 1: Formspree (set formspreeId in src/config/site.js)
    if (site.formspreeId) {
      setStatus({ state: 'sending', message: 'Sending…' })
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error(String(res.status))
        e.target.reset()
        setStatus({ state: 'sent', message: 'Message sent. I will reply by email.' })
      } catch {
        setStatus({
          state: 'error',
          message: `The message could not be sent. Please email me at ${site.email}.`,
        })
      }
      return
    }

    // Option 2 (default): open the visitor's email app with the message filled in
    const body = `${data.message}\n\n— ${data.name} (${data.email})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`
    setStatus({ state: 'sent', message: 'Your email app should open with the message ready to send.' })
  }

  const details = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: LinkedinIcon, label: 'LinkedIn', value: 'in/sean-vengngy', href: site.links.linkedin },
    { icon: GithubIcon, label: 'GitHub', value: 'vengngy-s', href: site.links.github },
    { icon: MapPin, label: 'Location', value: site.location },
  ]

  return (
    <Section
      id="contact"
      title="Contact me"
      lede="Open to data science roles, research collaboration and conversations about machine learning."
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <ul className="space-y-6">
          {details.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <Icon className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[0.85rem] text-ink-2">{label}</p>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="break-words font-medium transition-colors hover:text-accent"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="font-medium">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={onSubmit} className="rounded-xl border border-rule bg-paper-2 p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-[0.9rem] font-medium">
              Name
              <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block text-[0.9rem] font-medium">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
            </label>
          </div>
          <label className="mt-5 block text-[0.9rem] font-medium">
            Subject
            <input name="subject" required className={field} placeholder="What is this about?" />
          </label>
          <label className="mt-5 block text-[0.9rem] font-medium">
            Message
            <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Write your message" />
          </label>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" className={btn.primary} disabled={status.state === 'sending'}>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </button>
            <p
              role="status"
              className={`text-[0.9rem] ${status.state === 'error' ? 'text-red-600 dark:text-red-400' : 'text-ink-2'}`}
            >
              {status.message}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}
