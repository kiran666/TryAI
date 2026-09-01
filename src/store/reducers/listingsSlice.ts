import { createSlice } from '@reduxjs/toolkit'

export type Listing = {
  id: string
  title: string
  price: string
  location: string
  type: string
  status: 'active' | 'pending' | 'sold'
}

type ListingsState = {
  items: Listing[]
  loading: boolean
  error: string | null
  filters: {
    type: string
    city: string
    budget: string
  }
}

const initialState: ListingsState = {
  items: [],
  loading: false,
  error: null,
  filters: {
    type: '',
    city: '',
    budget: '',
  },
}

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    fetchListingsStart: (state) => {
      state.loading = true
      state.error = null
    },
    fetchListingsSuccess: (state, action: { payload: Listing[] }) => {
      state.items = action.payload
      state.loading = false
      state.error = null
    },
    fetchListingsFailure: (state, action: { payload: string }) => {
      state.loading = false
      state.error = action.payload
    },
    setListingFilters: (state, action: { payload: Partial<ListingsState['filters']> }) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearListingError: (state) => {
      state.error = null
    },
  },
})

export const {
  fetchListingsStart,
  fetchListingsSuccess,
  fetchListingsFailure,
  setListingFilters,
  clearListingError,
} = listingsSlice.actions

export default listingsSlice.reducer
