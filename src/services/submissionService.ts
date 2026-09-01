import { apiClient } from './apiClient'

export type SubmissionPayload = {
  ownerName: string
  phone: string
  email: string
  propertyTitle: string
  propertyType: string
  city: string
  price: string
  bedrooms: string
  bathrooms: string
  address: string
  description: string
}

export const submissionService = {
  submitProperty: (payload: SubmissionPayload) => apiClient.post<{ success: boolean; id: string }>('/properties', payload),
  reviewSubmission: (id: string, action: 'approve' | 'reject') =>
    apiClient.post<{ success: boolean }>(`/properties/${id}/review`, { action }),
}
