import { education, personal, projects, skills, summary } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import '../styles/AboutStitch.css'

export default function About() {
  const currentEducation = education[0]

  return (
    <section id="about" className="about portfolio-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__grid">
          <div className="about__copy reveal">
            <SectionHeading id="about-heading">About me</SectionHeading>
            <div className="about__body">
              <div className="about__who">
                <h3 className="about__subheading">Who am I?</h3>
                <p className="about__text">
                  {personal.name} is a {personal.role} based in {personal.location},
                  building responsive web applications with React.js, JavaScript,
                  HTML5, and CSS3.
                  {currentEducation
                    ? ` Currently pursuing a ${currentEducation.degree} at ${currentEducation.institution} (${currentEducation.period}).`
                    : ''}
                </p>
              </div>
              <p className="about__text">{summary}</p>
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
