export const ROUTES = {
  HOME: '/',
  REAL_ESTATE: '/real-estate',
  POST_PROPERTY: '/post-property',
  ADMIN: '/admin',
  LOGIN: '/login',
  PROFILE: '/profile',
} as const

export const routeConfig = [
  { path: ROUTES.HOME, label: 'Home' },
  { path: ROUTES.REAL_ESTATE, label: 'Listings' },
  { path: ROUTES.POST_PROPERTY, label: 'Sell Property' },
  { path: ROUTES.ADMIN, label: 'Admin Review' },
]
