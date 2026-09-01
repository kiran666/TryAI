import type { Middleware } from '@reduxjs/toolkit'
import { setError } from '../reducers/uiSlice'

type ErrorAction = {
  error?: boolean
  payload?: unknown
}

export const errorMiddleware: Middleware = (store) => (next) => (action) => {
  if (typeof action === 'object' && action && 'error' in action && action.error) {
    const errorAction = action as ErrorAction
    const message =
      typeof errorAction.payload === 'string' ? errorAction.payload : 'Something went wrong.'
    store.dispatch(setError(message))
  }

  return next(action)
}
