type Props = {
  image: string
  title: string
  price: string
  location: string
  year: string
  status: string
  type: string
  features: string[]
}

const PropertyCard = ({ image, title, price, location, year, status, type, features }: Props) => (
  <article className="vehicle-card">
    <div className="vehicle-card__image-wrap">
      <img src={image} alt={title} className="vehicle-card__image" />
      <span className="vehicle-card__badge">Verified</span>
    </div>

    <div className="vehicle-card__content">
      <div className="vehicle-card__top-row">
        <div>
          <p className="vehicle-card__eyebrow">{year} • {type}</p>
          <h3>{title}</h3>
        </div>
        <span className="vehicle-card__status">{status}</span>
      </div>

      <div className="vehicle-card__meta">
        <span>{location}</span>
      </div>

      <ul className="vehicle-card__tags">
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

      <div className="vehicle-card__footer">
        <div>
          <div className="vehicle-card__price">{price}</div>
          <div className="vehicle-card__subprice">Transparent pricing</div>
        </div>
        <button type="button" className="vehicle-card__cta">View Details</button>
      </div>
    </div>
  </article>
)

export default PropertyCard
