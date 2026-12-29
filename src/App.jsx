import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useScrollReveal from './components/useScrollReveal'

export default function App() {
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}