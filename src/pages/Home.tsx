import { Link } from 'react-router-dom'
import '../styles/Home.css'

const Home = () => {
  const pages = [
    {
      id: 'real-estate',
      title: 'Real Estate',
      description: 'Browse and manage real estate properties',
      icon: '🏠',
    },
    // Add more pages here in the future
  ]

  return (
    <div className="home-container">
      <h1>Welcome to My App</h1>
      <p className="subtitle">Select a section below to get started</p>
      
      <div className="tiles-grid">
        {pages.map((page) => (
          <Link
            key={page.id}
            to={`/${page.id}`}
            className="tile"
          >
            <div className="tile-icon">{page.icon}</div>
            <h2>{page.title}</h2>
            <p>{page.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home
