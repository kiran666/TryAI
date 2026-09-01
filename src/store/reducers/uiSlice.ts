import { createSlice } from '@reduxjs/toolkit'

type UiState = {
  isLoading: boolean
  error: string | null
  toast: string | null
}

const initialState: UiState = {
  isLoading: false,
  error: null,
  toast: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, action: { payload: boolean }) => {
      state.isLoading = action.payload
    },
    setError: (state, action: { payload: string | null }) => {
      state.error = action.payload
    },
    setToast: (state, action: { payload: string | null }) => {
      state.toast = action.payload
    },
  },
})

export const { setLoading, setError, setToast } = uiSlice.actions

export default uiSlice.reducer
