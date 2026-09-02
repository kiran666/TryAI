import { Provider } from 'react-redux'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import RealEstate from './pages/RealEstate'
import ThingsToKnow from './pages/ThingsToKnow/ThingsToKnow'
import PostProperty from './pages/PostProperty/PostProperty'
import AdminReview from './pages/AdminReview/AdminReview'
import AppLayout from '../components/AppLayout'
import { store } from '../store'
import '../styles/branding/index.scss'
import '../styles/AppLayout.scss'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/real-estate" element={<RealEstate />} />
            <Route path="/things-to-know" element={<ThingsToKnow />} />
            <Route path="/post-property" element={<PostProperty />} />
            <Route path="/admin" element={<AdminReview />} />
          </Routes>
        </AppLayout>
      </Router>
    </Provider>
  )
}

export default App
