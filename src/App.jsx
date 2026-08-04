import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Skills from './components/Skills'
import TechMarquee from './components/TechMarquee'
import Projects from './components/Projects'
import Services from './components/Services'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import Courses from './components/Courses'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import { ScrollProgress, BackToTop } from './components/ScrollUtils'
import Blog from './components/Blog'
import GithubActivity from './components/GithubActivity'
import CustomCursor from './components/CustomCursor'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')
  const [interest, setInterest] = useState(null) // { type: 'course' | 'hire', label: string }

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const goToContact = (interestData) => {
    setInterest(interestData)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <LoadingScreen show={loading} />
      <CustomCursor />
      <ScrollProgress />
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <TechMarquee />
        <Projects />
        <Services />
        <Experience />
        <Testimonials />
        <Blog />
        <GithubActivity />
        <Courses onNotify={goToContact} />
        <Contact interest={interest} />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
};