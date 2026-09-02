import { Link } from 'react-router-dom'
import Breadcrumbs from '../../../components/Breadcrumbs'
import { homePageMock } from '../../../mocks/home'
import '../../../styles/Home.scss'

const Home = () => {
  const { eyebrow, heading, intro, choices, featured } = homePageMock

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
          <p className="eyebrow">{eyebrow}</p>
          <h1>{heading}</h1>
          <p className="intro">{intro}</p>

          <div className="home-choices">
            {choices.map((choice) => (
              <Link key={choice.title} to={choice.to} className={`choice-card ${choice.variant === 'alt' ? 'alt' : ''}`}>
                <span className="choice-label">{choice.label}</span>
                <h2>{choice.title}</h2>
                <p>{choice.description}</p>
                <span className="choice-link">{choice.linkText}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured home preview">
          <div className="property-card">
            <div className="property-image">
              <span className="property-badge">{featured.badge}</span>
            </div>
            <div className="property-body">
              <div className="property-row">
                <div>
                  <span className="property-label">Price</span>
                  <strong>{featured.price}</strong>
                </div>
                <span className="status-pill">{featured.status}</span>
              </div>

              <h2>{featured.title}</h2>
              <p>{featured.details}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
