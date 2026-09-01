export class AppError extends Error {
  status?: number
  code?: string

  constructor(message: string, options?: { status?: number; code?: string }) {
    super(message)
    this.name = 'AppError'
    this.status = options?.status
    this.code = options?.code
  }
}

export const handleApiError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Something went wrong while processing the request.'
}
