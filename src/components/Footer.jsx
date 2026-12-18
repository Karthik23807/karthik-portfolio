import { navLinks, personal } from '../data'
import Icon from './Icon'
import '../styles/FooterStitch.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {personal.name}. All rights reserved.
        </p>

        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
          >
            <Icon name="github" size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
          >
            <Icon name="linkedin" size={18} />
          </a>
          <a
            href={'mailto:' + personal.email}
            aria-label={'Email ' + personal.name}
          >
            <Icon name="mail" size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
