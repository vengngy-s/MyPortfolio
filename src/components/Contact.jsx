import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import site from '../config/site'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Reveal, btn } from './ui'

const field =
  'mt-1.5 w-full rounded-xl border border-rule bg-paper px-4 py-3 text-ink placeholder:text-ink-2/60 transition-colors focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-accent/15'

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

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
        form.reset()
        setStatus({ state: 'sent', message: 'Message sent. I will reply by email.' })
      } catch {
        setStatus({ state: 'error', message: `The message could not be sent. Please email me at ${site.email}.` })
      }
      return
    }

    // Option 2 (default): open the visitor's email app with the message filled in
    const body = `${data.message}\n\n— ${data.name} (${data.email})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`
    setStatus({ state: 'sent', message: 'Your email app should open with the message ready to send.' })
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-white md:px-14 md:py-20">
            <div className="absolute inset-0 bg-gradient" aria-hidden="true" />
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(rgb(255 255 255 / 0.18) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.18) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse at 80% 20%, #000, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 80% 20%, #000, transparent 70%)',
              }}
              aria-hidden="true"
            />
            <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <p className="font-mono text-[1.2rem] font-semibold tracking-tight text-white/85 md:text-[1.45rem]">{'// 07 — contact'}</p>
                <h2 className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                  Let’s turn your data into decisions.
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
                  Open to data science roles, research collaboration and conversations about machine learning.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#0e1b33] transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex size-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition-colors hover:bg-white/20"
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                  </button>
                  <span role="status" className="ml-1 text-[0.85rem] text-white/80">
                    {copied ? 'Copied' : ''}
                  </span>
                </div>

                <ul className="mt-10 space-y-3 text-white/85">
                  <li>
                    <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-white">
                      <LinkedinIcon className="size-[1.1rem]" /> in/sean-vengngy
                    </a>
                  </li>
                  <li>
                    <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-white">
                      <GithubIcon className="size-[1.1rem]" /> github.com/vengngy-s
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-3">
                    <MapPin className="size-[1.1rem]" aria-hidden="true" /> {site.location}
                  </li>
                </ul>
              </div>

              <form onSubmit={onSubmit} className="rounded-3xl bg-paper p-6 text-ink shadow-soft md:p-8">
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
                  <p role="status" className={`text-[0.9rem] ${status.state === 'error' ? 'text-red-600 dark:text-red-400' : 'text-ink-2'}`}>
                    {status.message}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
