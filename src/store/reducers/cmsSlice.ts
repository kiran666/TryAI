import { createSlice } from '@reduxjs/toolkit'

export type CmsSection = {
  slug: string
  title: string
  content: string
}

type CmsState = {
  sections: CmsSection[]
  loading: boolean
  error: string | null
}

const initialState: CmsState = {
  sections: [],
  loading: false,
  error: null,
}

const cmsSlice = createSlice({
  name: 'cms',
  initialState,
  reducers: {
    cmsLoadStart: (state) => {
      state.loading = true
      state.error = null
    },
    cmsLoadSuccess: (state, action: { payload: CmsSection[] }) => {
      state.sections = action.payload
      state.loading = false
      state.error = null
    },
    cmsLoadFailure: (state, action: { payload: string }) => {
      state.loading = false
      state.error = action.payload
    },
  },
})

export const { cmsLoadStart, cmsLoadSuccess, cmsLoadFailure } = cmsSlice.actions

export default cmsSlice.reducer
