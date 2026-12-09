import { Fragment, useRef, useState } from 'react'
import DevicePreview from './DevicePreview'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import '../styles/ProjectShowcase.css'

function isValidHttpUrl(url) {
  if (typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export default function ProjectShowcase({ projects }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStart = useRef(0)

  if (!projects.length) return null

  const activeProject = projects[activeIndex]
  const highlights = activeProject.highlights?.length
    ? activeProject.highlights
    : [{ label: 'Tech stack:', detail: activeProject.tech.join(', ') }]
  const hasLiveUrl = isValidHttpUrl(activeProject.live)
  const hasGithubUrl = isValidHttpUrl(activeProject.github)

  const move = (delta) => {
    setActiveIndex((current) => (current + delta + projects.length) % projects.length)
  }

  return (
    <section
      id="projects"
      className="project-showcase portfolio-section"
      aria-labelledby="projects-heading"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <div className="container project-showcase__inner">
        <SectionHeading id="projects-heading" light>Projects</SectionHeading>
        <p className="sr-only" aria-live="polite">
          {`${activeProject.title}, project ${activeIndex + 1} of ${projects.length}`}
        </p>

        <div
          className="project-showcase__stage"
          onTouchStart={(event) => {
            touchStart.current = event.changedTouches[0].screenX
          }}
          onTouchEnd={(event) => {
            const distance = event.changedTouches[0].screenX - touchStart.current
            if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1)
          }}
        >
          <div className="project-showcase__frame-set" key={activeProject.title}>
            <DevicePreview project={activeProject} type="desktop" />
            <DevicePreview project={activeProject} type="mobile" />
          </div>
          <button
            className="icon-button icon-button--showcase project-showcase__previous"
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous project"
          >
            <Icon name="chevronLeft" />
          </button>
          <button
            className="icon-button icon-button--showcase project-showcase__next"
            type="button"
            onClick={() => move(1)}
            aria-label="Next project"
          >
            <Icon name="chevronRight" />
          </button>
        </div>

        <div className="project-showcase__controls" role="group" aria-label="Project selector">
          <button
            className="icon-button icon-button--showcase"
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous project"
          >
            <Icon name="chevronLeft" />
          </button>
          <div className="project-showcase__counter">
            <span className="project-showcase__dots" aria-hidden="true">
              {projects.map((project, index) => (
                <span
                  key={project.title}
                  className={index === activeIndex ? 'is-active' : ''}
                />
              ))}
            </span>
            {activeIndex + 1} / {projects.length}
          </div>
          <button
            className="icon-button icon-button--showcase"
            type="button"
            onClick={() => move(1)}
            aria-label="Next project"
          >
            <Icon name="chevronRight" />
          </button>
        </div>

        <div className="project-showcase__thumbnails" role="group" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              key={project.title}
              className={'project-showcase__thumbnail' + (index === activeIndex ? ' is-active' : '')}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
            >
              <span>{index + 1}</span>
              <strong>{project.title}</strong>
            </button>
          ))}
        </div>

        <div className="project-showcase__details" key={activeProject.title + '-details'}>
          <div className="project-showcase__overview">
            <h3>{activeProject.title}</h3>
            {highlights.map((item, index) => (
              <Fragment key={item.label}>
                {index > 0 ? (
                  <div className="project-showcase__divider" aria-hidden="true" />
                ) : null}
                <p>
                  <strong>{item.label}</strong> {item.detail}
                </p>
              </Fragment>
            ))}
          </div>

          <div className="project-showcase__content">
            {hasLiveUrl || hasGithubUrl ? (
              <div className="project-showcase__links">
                {hasLiveUrl ? (
                  <a
                    href={activeProject.live}
                    className="button button--showcase"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Icon name="external" size={18} />
                    Live project
                  </a>
                ) : null}
                {hasGithubUrl ? (
                  <a
                    href={activeProject.github}
                    className="button button--showcase"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Icon name="github" size={18} />
                    Source code
                  </a>
                ) : null}
              </div>
            ) : null}
            <p className="project-showcase__description">{activeProject.description}</p>
            <ul className="project-showcase__tags" aria-label={activeProject.title + ' technologies'}>
              {activeProject.tech.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
