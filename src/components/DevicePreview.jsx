import Icon from './Icon'

export default function DevicePreview({ project, type }) {
  const isPhone = type === 'mobile'
  const rawSource = isPhone ? project.previewMobile : project.previewDesktop
  const source = typeof rawSource === 'string' ? rawSource.trim() : ''
  const label = isPhone ? 'Mobile preview' : 'Desktop preview'
  const customAlt = isPhone ? project.previewMobileAlt : project.previewDesktopAlt
  const altText =
    typeof customAlt === 'string' && customAlt.trim()
      ? customAlt.trim()
      : `${project.title} ${label.toLowerCase()}`

  return (
    <div className={'device-preview device-preview--' + type}>
      <div className="device-preview__label">
        <Icon name={isPhone ? 'device' : 'projects'} size={15} />
        {label}
      </div>
      <div className="device-preview__frame">
        <div className="device-preview__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {isPhone ? <div className="device-preview__speaker" aria-hidden="true" /> : null}
        <div className="device-preview__screen">
          {source ? (
            <img
              src={source}
              alt={altText}
              width={isPhone ? 327 : 1024}
              height={isPhone ? 634 : 477}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          ) : (
            <div className="device-preview__placeholder">
              <span className="device-preview__placeholder-label">Project preview</span>
              <strong>{project.title}</strong>
              <span>{project.tech.join(' · ')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
