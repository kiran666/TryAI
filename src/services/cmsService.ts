import { apiClient } from './apiClient'

export type CmsResponse = {
  sections: Array<{
    slug: string
    title: string
    content: string
  }>
}

export const cmsService = {
  getSections: () => apiClient.get<CmsResponse>('/cms/sections'),
}
