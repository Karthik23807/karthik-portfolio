import { useEffect, useState, useSyncExternalStore } from 'react'
import { navLinks, personal } from '../data'
import Icon from './Icon'
import MobileNavDrawer from './MobileNavDrawer'
import '../styles/NavbarStitch.css'

const THEME_EVENT = 'portfolio-theme-change'

function subscribeTheme(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(THEME_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(THEME_EVENT, callback)
  }
}

function getThemeSnapshot() {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function getThemeServerSnapshot() {
  return 'light'
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    if (!sections.length) return undefined

    const updateActiveSection = () => {
      const scrollTop = window.scrollY
      if (scrollTop <= 16) {
        setActiveSection(sections[0].id)
        return
      }

      const nearBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 16
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id)
        return
      }

      const headerOffset = 128
      let current = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= headerOffset) {
          current = section.id
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  const closeMenu = () => setOpen(false)
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  return (
    <>
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__brand-name">{personal.name}</span>
        </a>

        <nav
          className={`navbar__nav ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {navLinks.map((link) => {
            const isCurrent = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                className={'navbar__link' + (isCurrent ? ' is-active' : '')}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="navbar__actions">
          <a
            href="/Karthik-Resume.pdf"
            className="navbar__resume button button--secondary"
            download
          >
            <Icon name="download" size={18} />
            <span>Download resume</span>
          </a>
          <button
            type="button"
            className={`navbar__menu ${open ? 'is-open' : ''}`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
      <MobileNavDrawer
        activeSection={activeSection}
        isOpen={open}
        navLinks={navLinks}
        onClose={closeMenu}
        onThemeToggle={toggleTheme}
        theme={theme}
      />
    </>
  )
}
