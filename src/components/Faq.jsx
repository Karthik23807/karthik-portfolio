import { faqs } from '../data'
import SectionHeading from './SectionHeading'
import '../styles/FaqStitch.css'

export default function Faq() {
  if (!faqs.length) return null

  return (
    <section id="faq" className="faq portfolio-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="reveal">
          <SectionHeading id="faq-heading">Frequently asked questions</SectionHeading>
        </div>

        <div className="faq__list reveal">
          {faqs.map((item) => (
            <article key={item.question} className="faq__card">
              <h3 className="faq__question">{item.question}</h3>
              <p className="faq__answer">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
