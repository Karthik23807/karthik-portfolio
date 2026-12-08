import { education, projects, skills, summary } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import '../styles/AboutStitch.css'

export default function About() {
  const currentEducation = education[0]

  return (
    <section id="about" className="about portfolio-section">
      <div className="container">
        <div className="about__grid">
          <div className="about__copy reveal">
            <SectionHeading>About me</SectionHeading>
            <div className="about__body">
              <p className="about__text">{summary}</p>
              {currentEducation ? (
                <p className="about__text">
                  Currently pursuing a {currentEducation.degree} at{' '}
                  {currentEducation.institution} ({currentEducation.period}), while
                  building practical frontend web projects.
                </p>
              ) : null}
            </div>
          </div>

          <div className="about__highlights reveal" aria-label="Portfolio highlights">
            <article className="about__highlight">
              <Icon name="projects" />
              <strong>{projects.filter((project) => project.live).length} live projects</strong>
              <span>Production builds</span>
            </article>
            <article className="about__highlight">
              <Icon name="code" />
              <strong>React.js</strong>
              <span>Core focus</span>
            </article>
            <article className="about__highlight">
              <Icon name="device" />
              <strong>{skills.Frontend?.length || 0} frontend skills</strong>
              <span>Responsive development</span>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
