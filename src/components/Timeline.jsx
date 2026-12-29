import { education, experience } from '../data'
import SectionHeading from './SectionHeading'
import '../styles/TimelineStitch.css'

export default function Timeline() {
  const items = [
    ...experience.map((e) => ({
      period: e.period,
      title: e.role,
      subtitle: e.company,
      type: 'Experience',
    })),
    ...education.map((e) => ({
      period: e.period,
      title: e.degree,
      subtitle: e.institution,
      type: 'Education',
    })),
  ]

  if (!items.length) return null

  return (
    <section id="education" className="timeline-section portfolio-section" aria-labelledby="education-heading">
      <div className="container">
        <div className="reveal">
          <SectionHeading id="education-heading">Education</SectionHeading>
        </div>

        <ol className="timeline reveal">
          {items.map((item, i) => (
            <li key={item.title + item.period + i} className="timeline__item">
              <div className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card">
                <header className="timeline__card-head">
                  <h3 className="timeline__title">{item.title}</h3>
                  <span className="timeline__period">{item.period}</span>
                </header>
                <p className="timeline__subtitle">{item.subtitle}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
