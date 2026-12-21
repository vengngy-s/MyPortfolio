import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from '../lib/navigation'
import Hero from '../components/Hero'
import TechMarquee from '../components/TechMarquee'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Education from '../components/Education'
import Certificates from '../components/Certificates'
import Contact from '../components/Contact'

/** The one-page portfolio. Reorder or remove sections here. */
export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()

  // arriving from another page with a section to show (e.g. "All projects" on a case study)
  useEffect(() => {
    const id = location.state?.scrollTo
    if (!id) return
    const t = setTimeout(() => {
      scrollToId(id, false)
      navigate('.', { replace: true, state: null })
    }, 30)
    return () => clearTimeout(t)
  }, [location.state, navigate])

  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Certificates />
      <Contact />
    </>
  )
}
