export default function SectionHeading({ children, light = false, id }) {
  return (
    <header className={'section-heading' + (light ? ' section-heading--light' : '')}>
      <h2 id={id} className="section-heading__title">{children}</h2>
      <span className="section-heading__rule" aria-hidden="true" />
    </header>
  )
}
