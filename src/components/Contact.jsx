import { useRef, useState } from 'react'
import { personal } from '../data'
import Icon from './Icon'
import SectionHeading from './SectionHeading'
import '../styles/ContactStitch.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateFields(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Error: Please enter your name.'
  }
  const email = values.email.trim()
  if (!email) {
    errors.email = 'Error: Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Error: Enter an email address in the format you@example.com.'
  }
  if (!values.message.trim()) {
    errors.message = 'Error: Please enter a message.'
  }
  return errors
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState('')

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const errors = validateFields(values)
  const showError = {
    name: Boolean((touched.name || submitted) && errors.name),
    email: Boolean((touched.email || submitted) && errors.email),
    message: Boolean((touched.message || submitted) && errors.message),
  }

  const handleChange = (field) => (e) => {
    const nextValue = e.target.value
    setValues((current) => ({ ...current, [field]: nextValue }))
    if (status) setStatus('')
  }

  const handleBlur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    const currentErrors = validateFields(values)
    if (Object.keys(currentErrors).length > 0) {
      setStatus('Please check the highlighted fields below.')
      if (currentErrors.name) nameRef.current?.focus()
      else if (currentErrors.email) emailRef.current?.focus()
      else if (currentErrors.message) messageRef.current?.focus()
      return
    }

    const name = values.name.trim()
    const email = values.email.trim()
    const message = values.message.trim()
    const subject = encodeURIComponent('Portfolio contact from ' + name)
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')')
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setStatus(
      `Opening your email client with your drafted message. You can also email ${personal.email} directly.`
    )
  }

  return (
    <section id="contact" className="contact-section portfolio-section" aria-labelledby="contact-heading">
      <div className="container contact-section__grid">
        <div className="contact-section__details reveal">
          <SectionHeading id="contact-heading" light>Let&apos;s work together</SectionHeading>
          <p className="contact-section__intro">
            Have a project or opportunity? Drop me a message. Open to
            internships, freelance work and frontend roles.
          </p>

          <div className="contact-section__methods">
            <a href={'mailto:' + personal.email}>
              <Icon name="mail" />
              <span>{personal.email}</span>
            </a>
            <a href={'tel:' + personal.phone}>
              <Icon name="phone" />
              <span>{personal.phone}</span>
            </a>
          </div>

          <div className="contact-section__socials">
            <a
              href={personal.github}
              className="button button--showcase"
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`GitHub profile for ${personal.name}`}
            >
              <Icon name="github" size={18} />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              className="button button--showcase"
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`LinkedIn profile for ${personal.name}`}
            >
              <Icon name="linkedin" size={18} />
              LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-section__form reveal" onSubmit={handleSubmit} noValidate>
          <p className="contact-section__legend">
            Fields marked <span aria-hidden="true">*</span> are required.
          </p>
          <div className="contact-section__field">
            <label htmlFor="contact-name">
              <span>Name <i aria-hidden="true">*</i></span>
            </label>
            <input
              ref={nameRef}
              id="contact-name"
              type="text"
              name="name"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={handleChange('name')}
              onBlur={handleBlur('name')}
              aria-invalid={showError.name ? 'true' : 'false'}
              aria-describedby={showError.name ? 'contact-name-error' : undefined}
              className={showError.name ? 'is-invalid' : undefined}
            />
            {showError.name ? (
              <p id="contact-name-error" className="contact-section__error">
                <Icon name="alert" size={15} />
                <span>{errors.name}</span>
              </p>
            ) : null}
          </div>

          <div className="contact-section__field">
            <label htmlFor="contact-email">
              <span>Email <i aria-hidden="true">*</i></span>
            </label>
            <input
              ref={emailRef}
              id="contact-email"
              type="email"
              name="email"
              required
              maxLength={120}
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              aria-invalid={showError.email ? 'true' : 'false'}
              aria-describedby={showError.email ? 'contact-email-error' : undefined}
              className={showError.email ? 'is-invalid' : undefined}
            />
            {showError.email ? (
              <p id="contact-email-error" className="contact-section__error">
                <Icon name="alert" size={15} />
                <span>{errors.email}</span>
              </p>
            ) : null}
          </div>

          <div className="contact-section__field">
            <label htmlFor="contact-message">
              <span>Message <i aria-hidden="true">*</i></span>
            </label>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows="5"
              required
              maxLength={1500}
              placeholder="Tell me about your project or opportunity..."
              value={values.message}
              onChange={handleChange('message')}
              onBlur={handleBlur('message')}
              aria-invalid={showError.message ? 'true' : 'false'}
              aria-describedby={showError.message ? 'contact-message-error' : undefined}
              className={showError.message ? 'is-invalid' : undefined}
            />
            {showError.message ? (
              <p id="contact-message-error" className="contact-section__error">
                <Icon name="alert" size={15} />
                <span>{errors.message}</span>
              </p>
            ) : null}
          </div>

          <div className="contact-section__submit">
            <button type="submit" className="button button--primary">
              <Icon name="send" size={18} />
              Send message
            </button>
            <p className="contact-section__status" role="status" aria-live="polite">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
