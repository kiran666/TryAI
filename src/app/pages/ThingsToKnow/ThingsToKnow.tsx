import './ThingsToKnow.scss'
import { thingsToKnowMock } from '../../../mocks/thingsToKnow'

const sections = thingsToKnowMock

const ThingsToKnow = () => {
  return (
    <div className="things-page">
      <div className="things-page__header">
        <p className="eyebrow">Punadhi</p>
        <h1>Things to Know</h1>
        <p className="intro-copy">
          Before buying, selling, or listing a property, it is important to verify legal,
          environmental and documentation requirements. This checklist helps you review the
          key compliance points before proceeding.
        </p>
      </div>

      <div className="things-accordion">
        {sections.map((section, sectionIndex) => (
          <details key={section.title} className="things-accordion__item" open={sectionIndex === 0}>
            <summary>
              <span>{section.title}</span>
              <span className="accordion-toggle" aria-hidden="true" />
            </summary>
            {section.summary && <p className="section-summary">{section.summary}</p>}
            {section.officialLinks && section.officialLinks.length > 0 && (
              <div className="section-links">
                <span className="section-links__label">Official resources</span>
                <div className="section-links__list">
                  {section.officialLinks.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="item-link">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="accordion-content">
              {section.items.map((item) => (
                <details key={item.title} className="accordion-row">
                  <summary>
                    <span>{item.title}</span>
                    <span className="accordion-toggle accordion-toggle--small" aria-hidden="true" />
                  </summary>
                  <div className="accordion-row__content">
                    <p>{item.description}</p>
                    {item.link && (
                      <a className="item-link" href={item.link} target="_blank" rel="noreferrer">
                        {item.linkLabel || 'Official link'}
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export default ThingsToKnow
