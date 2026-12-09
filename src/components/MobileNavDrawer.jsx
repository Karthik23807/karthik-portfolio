import { useEffect, useRef, useState } from 'react'
import { personal } from '../data'
import Icon from './Icon'
import '../styles/MobileNavDrawer.css'

const CLOSE_ANIMATION_MS = 220

const navIcons = {
  Home: 'home',
  About: 'user',
  Skills: 'code',
  Projects: 'projects',
  Education: 'education',
  Contact: 'mail',
}

export default function MobileNavDrawer({
  activeSection,
  isOpen,
  navLinks,
  onClose,
  onThemeToggle,
  theme,
}) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const closeTimerRef = useRef(null)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  const [phase, setPhase] = useState(isOpen ? 'open' : 'closed')

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen)
    setPhase(isOpen ? 'open' : 'closing')
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    window.clearTimeout(closeTimerRef.current)

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal()
        closeButtonRef.current?.focus()
      }
      return undefined
    }

    if (dialog.open) {
      closeTimerRef.current = window.setTimeout(() => {
        if (dialog.open) dialog.close()
        setPhase('closed')
      }, CLOSE_ANIMATION_MS)
    }

    return () => window.clearTimeout(closeTimerRef.current)
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation"
      className={'mobile-drawer' + (phase === 'closing' ? ' is-closing' : '')}
      aria-label="Primary navigation"
      onCancel={(event) => {
        if (event.cancelable) event.preventDefault()
        onClose()
      }}
      onClose={() => {
        if (isOpen) onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="mobile-drawer__sheet">
        <div className="mobile-drawer__head">
          <span className="mobile-drawer__brand">{personal.name}</span>
          <button
            ref={closeButtonRef}
            className="icon-button"
            type="button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile">
          {navLinks.map((link) => {
            const isCurrent = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                className={'mobile-drawer__link' + (isCurrent ? ' is-current' : '')}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={onClose}
              >
                <Icon name={navIcons[link.label]} />
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="mobile-drawer__actions">
          <a
            href="/Karthik-Resume.pdf"
            className="button button--primary"
            download
            onClick={onClose}
          >
            <Icon name="download" size={18} />
            Download resume
          </a>
          <button
            className="button button--secondary"
            type="button"
            onClick={onThemeToggle}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
            Use {theme === 'light' ? 'dark' : 'light'} theme
          </button>
        </div>
      </div>
    </dialog>
  )
}
