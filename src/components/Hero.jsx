import { personal } from '../data'
import Icon from './Icon'
import '../styles/HeroStitch.css'

export default function Hero() {
  return (
    <section id="home" className="hero portfolio-section" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <div className="hero__content reveal">
          <div className="hero__copy">
            <p className="hero__eyebrow">{personal.role}</p>
            <h1 id="hero-heading" className="hero__title">Hi, I&apos;m {personal.name}</h1>
            <p className="hero__intro">{personal.intro}</p>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="button button--primary">
              View projects
            </a>
            <a href="/Karthik-Resume.pdf" className="button button--secondary" download>
              <Icon name="download" size={18} />
              Download resume
            </a>
          </div>

          <ul className="hero__socials" aria-label="Social links">
            <li>
              <a href={personal.github} target="_blank" rel="noreferrer noopener" aria-label={`${personal.name} on GitHub`}>
                <Icon name="github" />
              </a>
            </li>
            <li>
              <a href={personal.linkedin} target="_blank" rel="noreferrer noopener" aria-label={`${personal.name} on LinkedIn`}>
                <Icon name="linkedin" />
              </a>
            </li>
            <li>
              <a href={'mailto:' + personal.email} aria-label={'Email ' + personal.name}>
                <Icon name="mail" />
              </a>
            </li>
          </ul>
        </div>

        <div className="hero__visual reveal">
          <div className="hero__backdrop" aria-hidden="true" />
          <figure className="hero__portrait">
            <img
              src={personal.avatar}
              alt={personal.name + ', Frontend Developer'}
              width="1106"
              height="1422"
              fetchPriority="high"
            />
          </figure>
          <span className="hero__chip hero__chip--top">
            <Icon name="code" size={16} />
            React.js
          </span>
          <span className="hero__chip hero__chip--bottom">
            <Icon name="device" size={16} />
            Responsive UI
          </span>
        </div>
      </div>
    </section>
  )
}
