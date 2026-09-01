import { configureStore } from '@reduxjs/toolkit'
import listingsReducer from './reducers/listingsSlice'
import submissionsReducer from './reducers/submissionsSlice'
import cmsReducer from './reducers/cmsSlice'
import uiReducer from './reducers/uiSlice'
import { errorMiddleware } from './middleware/errorMiddleware'

export const store = configureStore({
  reducer: {
    listings: listingsReducer,
    submissions: submissionsReducer,
    cms: cmsReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(errorMiddleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
