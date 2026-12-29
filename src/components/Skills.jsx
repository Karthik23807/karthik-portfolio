import { skills } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import '../styles/SkillsStitch.css'

export default function Skills() {
  const groups = Object.entries(skills)
  if (!groups.length) return null

  return (
    <section id="skills" className="skills portfolio-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="reveal">
          <SectionHeading id="skills-heading">Skills and tools</SectionHeading>
        </div>

        <div className="skills__grid reveal">
          {groups.map(([category, items]) => {
            const iconName = category === 'Tools' ? 'tool' : 'code'
            return (
              <article key={category} className="skills__card">
                <h3 className="skills__card-title">{category}</h3>
                <ul className="skills__list">
                  {items.map((s) => (
                    <li key={s} className="skills__chip">
                      <Icon name={iconName} size={15} />
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
