
import Breadcrumbs from '../../../components/Breadcrumbs'
import Hero from '../../../components/realEstate/Hero'
import FilterBar from '../../../components/realEstate/FilterBar'
import PropertyGrid from '../../../components/realEstate/PropertyGrid'
import FeaturedProperty from '../../../components/realEstate/FeaturedProperty'
import WhyChooseUs from '../../../components/realEstate/WhyChooseUs'
import ContactForm from '../../../components/realEstate/ContactForm'
import '../../../styles/RealEstate.scss'

export const RealEstate = () => (
  <div className="real-estate-page">
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px 0' }}>
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Listings' }]} />
    </div>
    <Hero />
    <div className="listing-shell">
      <FilterBar />
      <FeaturedProperty />
      <PropertyGrid />
      <WhyChooseUs />
      <ContactForm />
    </div>
  </div>
)

