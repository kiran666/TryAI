import PropertyCard from './PropertyCard'

const properties = [
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    title: '2 BHK Apartment',
    price: '₹48L',
    location: 'Adibatla',
    year: 'Ready to move',
    status: 'Featured',
    type: 'Apartment',
    features: ['2 BHK', '1200 sq ft', 'Lift access'],
  },
  {
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80',
    title: '3 BHK Villa',
    price: '₹92L',
    location: 'Adibatla',
    year: '2023',
    status: 'Premium',
    type: 'Villa',
    features: ['3 BHK', '1900 sq ft', 'Garden'],
  },
  {
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
    title: 'Luxury Plot',
    price: '₹35L',
    location: 'Adibatla',
    year: 'Approved',
    status: 'Investment',
    type: 'Plot',
    features: ['200 sq yd', 'Road access', 'Clear title'],
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    title: '1 BHK Studio',
    price: '₹26L',
    location: 'Adibatla',
    year: 'New launch',
    status: 'New',
    type: 'Studio',
    features: ['1 BHK', '650 sq ft', 'Balcony'],
  },
  {
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    title: '4 BHK Family Villa',
    price: '₹1.4Cr',
    location: 'Adibatla',
    year: '2024',
    status: 'Luxury',
    type: 'Villa',
    features: ['4 BHK', '2600 sq ft', 'Pool'],
  },
  {
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=900&q=80',
    title: 'Commercial Space',
    price: '₹68L',
    location: 'Adibatla',
    year: 'Prime location',
    status: 'Hot',
    type: 'Commercial',
    features: ['545 sq ft', 'Corner unit', 'Parking'],
  },
]

const PropertyGrid = () => (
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
        <PropertyCard key={i} {...p} />
      ))}
    </div>
  </section>
)

export default PropertyGrid
