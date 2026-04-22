import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RealEstate from './pages/RealEstate'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/real-estate" element={<RealEstate />} />
      </Routes>
    </Router>
  )
}

export default App
