import PropertyCard from './PropertyCard'

const properties = [
  {
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    title: '3 BHK Villa in Bongloor',
    price: '₹75L',
    location: 'Bongloor',
    features: ['3 BHK', '1800 sqft', 'Gated Community'],
  },
  {
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
    title: '2 BHK Apartment',
    price: '₹45L',
    location: 'Adibatla',
    features: ['2 BHK', '1200 sqft', 'Pool'],
  },
  {
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80',
    title: 'Premium Plot',
    price: '₹35L',
    location: 'Pharma City',
    features: ['200 sqyd', 'East Facing'],
  },
  {
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80',
    title: 'Luxury Villa',
    price: '₹1.2Cr',
    location: 'Bongloor',
    features: ['4 BHK', '2500 sqft', 'Private Garden'],
  },
  {
    image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=600&q=80',
    title: 'Affordable Plot',
    price: '₹22L',
    location: 'Adibatla',
    features: ['150 sqyd', 'West Facing'],
  },
  {
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
    title: 'Modern Apartment',
    price: '₹55L',
    location: 'Pharma City',
    features: ['3 BHK', '1400 sqft', 'Gym'],
  },
]

const PropertyGrid = () => (
  <section id="properties" className="py-8">
    <h2 className="text-2xl font-bold mb-6 text-gray-800">Available Properties</h2>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p, i) => (
        <PropertyCard key={i} {...p} />
      ))}
    </div>
  </section>
)

export default PropertyGrid
