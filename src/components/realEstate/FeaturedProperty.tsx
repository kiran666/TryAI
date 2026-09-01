const featured = {
  image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
  title: 'Premium Gated Villa',
  price: '₹1.5Cr',
  location: 'Bongloor',
  features: ['4 BHK', '3200 sqft', 'Private Pool', 'Clubhouse'],
}

const FeaturedProperty = () => (
  <section className="featured-section">
    <h2>Featured Property</h2>
    <div className="featured-panel">
      <img src={featured.image} alt={featured.title} className="featured-panel__image" />
      <div className="featured-panel__content">
        <h3>{featured.title}</h3>
        <div className="featured-panel__price">{featured.price}</div>
        <div className="featured-panel__location">{featured.location}</div>
        <ul className="featured-panel__features">
          {featured.features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
        <a href="#" className="property-card__link">
          View Details
        </a>
      </div>
    </div>
  </section>
)

export default FeaturedProperty
