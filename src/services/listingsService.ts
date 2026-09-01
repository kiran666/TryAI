import { apiClient } from './apiClient'

export type ListingApiResponse = {
  items: Array<{
    id: string
    title: string
    price: string
    location: string
    type: string
    status: 'active' | 'pending' | 'sold'
  }>
}

export const listingsService = {
  getListings: () => apiClient.get<ListingApiResponse>('/listings'),
  getListingById: (id: string) => apiClient.get<ListingApiResponse>(`/listings/${id}`),
}
