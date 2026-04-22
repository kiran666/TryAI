export const HOME_LOAD_DATA = 'HOME_LOAD_DATA'
export const HOME_SET_LOADING = 'HOME_SET_LOADING'

export const loadHomeData = (data: any) => ({
  type: HOME_LOAD_DATA,
  payload: data,
})

export const setHomeLoading = (loading: boolean) => ({
  type: HOME_SET_LOADING,
  payload: loading,
})
