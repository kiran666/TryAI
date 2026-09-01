import Home from '../app/pages/Home/Home'
import { RealEstate } from '../app/pages/RealEstate/RealEstate'

export const routes = [
  {
    path: '/',
    element: Home,
  },
  {
    path: '/real-estate',
    element: RealEstate,
  },
]

export default routes
