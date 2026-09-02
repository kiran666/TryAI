import PropertyCard from './PropertyCard'
import { realEstateMock } from '../../mocks/realEstate'

const PropertyGrid = () => {
  const { properties } = realEstateMock

  return (
    <section id="properties" className="inventory-section">
      <div className="inventory-section__header">
        <div>
          <p className="eyebrow">Top picks</p>
          <h2>Properties near Adibatla</h2>
        </div>
        <button type="button" className="inventory-link">See all listings</button>
      </div>

      <div className="inventory-grid">
        {properties.map((p, i) => (
          <PropertyCard key={`${p.title}-${i}`} {...p} />
        ))}
      </div>
    </section>
  )
}

export default PropertyGrid
