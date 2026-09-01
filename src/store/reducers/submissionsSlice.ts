import { createSlice } from '@reduxjs/toolkit'

export type SubmissionStatus = 'pending_review' | 'payment_pending' | 'approved' | 'rejected'

export type PropertySubmission = {
  id: string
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
  status: SubmissionStatus
  paymentVerified: boolean
  createdAt: string
}

type SubmissionsState = {
  items: PropertySubmission[]
  loading: boolean
  error: string | null
}

const initialState: SubmissionsState = {
  items: [],
  loading: false,
  error: null,
}

const submissionsSlice = createSlice({
  name: 'submissions',
  initialState,
  reducers: {
    submitPropertyStart: (state) => {
      state.loading = true
      state.error = null
    },
    submitPropertySuccess: (state, action: { payload: PropertySubmission }) => {
      state.items.unshift(action.payload)
      state.loading = false
      state.error = null
    },
    submitPropertyFailure: (state, action: { payload: string }) => {
      state.loading = false
      state.error = action.payload
    },
    updateSubmissionStatus: (state, action: { payload: { id: string; status: SubmissionStatus; paymentVerified?: boolean } }) => {
      const index = state.items.findIndex((item) => item.id === action.payload.id)
      if (index >= 0) {
        state.items[index] = {
          ...state.items[index],
          status: action.payload.status,
          paymentVerified: action.payload.paymentVerified ?? state.items[index].paymentVerified,
        }
      }
    },
  },
})

export const {
  submitPropertyStart,
  submitPropertySuccess,
  submitPropertyFailure,
  updateSubmissionStatus,
} = submissionsSlice.actions

export default submissionsSlice.reducer
