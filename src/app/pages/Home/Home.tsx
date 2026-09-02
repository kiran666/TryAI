import { Link } from 'react-router-dom'
import Breadcrumbs from '../../../components/Breadcrumbs'
import '../../../styles/Home.scss'

const Home = () => {
  return (
    <div className="home-page">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px 0' }}>
        <Breadcrumbs items={[{ label: 'Home' }]} />
      </div>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">P</span>
          <span className="brand-text">Punadhi</span>
        </div>

        <div className="nav-actions">
          <Link to="/real-estate" className="primary-btn">View Listings</Link>
        </div>
      </header>

      <main className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Foundation for your next chapter</p>
          <h1>Find a home, or list your property with confidence.</h1>
          <p className="intro">
            Punadhi connects buyers with trusted homes and gives property owners a secure way to list their property for admin review, payment verification, and approval.
          </p>

          <div className="home-choices">
            <Link to="/real-estate" className="choice-card">
              <span className="choice-label">For customers</span>
              <h2>Buy or view listings</h2>
              <p>Browse verified homes and property opportunities in your preferred area.</p>
              <span className="choice-link">View listings →</span>
            </Link>

            <Link to="/post-property" className="choice-card alt">
              <span className="choice-label">For property owners</span>
              <h2>Post your property</h2>
              <p>Submit your listing details and let the admin team review, verify payment, and approve it.</p>
              <span className="choice-link">Post property →</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured home preview">
          <div className="property-card">
            <div className="property-image">
              <span className="property-badge">Featured</span>
            </div>
            <div className="property-body">
              <div className="property-row">
                <div>
                  <span className="property-label">Price</span>
                  <strong>₹1,240,000</strong>
                </div>
                <span className="status-pill">For Sale</span>
              </div>

              <h2>Modern Hillside Villa</h2>
              <p>4 Beds • 3 Baths • 2,740 sq ft</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
