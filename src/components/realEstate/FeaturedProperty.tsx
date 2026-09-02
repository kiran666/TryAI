import { realEstateMock } from '../../mocks/realEstate'

const FeaturedProperty = () => {
  const { featuredProperty } = realEstateMock

  return (
    <section className="featured-section">
      <h2>Featured Property</h2>
      <div className="featured-panel">
        <img src={featuredProperty.image} alt={featuredProperty.title} className="featured-panel__image" />
        <div className="featured-panel__content">
          <h3>{featuredProperty.title}</h3>
          <div className="featured-panel__price">{featuredProperty.price}</div>
          <div className="featured-panel__location">{featuredProperty.location}</div>
          <ul className="featured-panel__features">
            {featuredProperty.features.map((f, i) => (
              <li key={`${f}-${i}`}>{f}</li>
            ))}
          </ul>
          <a href="#" className="property-card__link">
            View Details
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProperty
