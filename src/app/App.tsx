import { Provider } from 'react-redux'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RealEstate from './pages/RealEstate'
import PostProperty from './pages/PostProperty'
import AdminReview from './pages/AdminReview'
import { store } from '../store'
import '../styles/branding/index.scss'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/real-estate" element={<RealEstate />} />
          <Route path="/post-property" element={<PostProperty />} />
          <Route path="/admin" element={<AdminReview />} />
        </Routes>
      </Router>
    </Provider>
  )
}

export default App
