import { Link } from 'react-router-dom'
import '../styles/RealEstate.css'

const RealEstate = () => {
  return (
    <div className="real-estate-container">
      <div className="header">
        <Link to="/" className="back-button">← Back to Home</Link>
        <h1>Real Estate</h1>
      </div>
      
      <div className="content">
        <p>Welcome to the Real Estate section. This is where you can browse and manage properties.</p>
        <p style={{ color: '#999', marginTop: '20px', fontSize: '14px' }}>
          Content coming soon...
        </p>
      </div>
    </div>
  )
}

export default RealEstate
