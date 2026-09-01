export type ApiStatus = 'idle' | 'loading' | 'success' | 'error'

export type RequestError = {
  message: string
  code?: string
  status?: number
}

export type PaginationMeta = {
  page: number
  limit: number
  total: number
}
