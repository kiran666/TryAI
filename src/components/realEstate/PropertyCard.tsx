type Props = {
  image: string
  title: string
  price: string
  location: string
  features: string[]
}

const PropertyCard = ({ image, title, price, location, features }: Props) => (
  <div className="property-card">
    <img src={image} alt={title} className="property-card__image" />
    <div className="property-card__content">
      <h3>{title}</h3>
      <div className="property-card__price">{price}</div>
      <div className="property-card__location">{location}</div>
      <ul className="property-card__tags">
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      <a href="#" className="property-card__link">
        View Details
      </a>
    </div>
  </div>
)

export default PropertyCard
