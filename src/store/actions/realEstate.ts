export const REAL_ESTATE_LOAD_PROPERTIES = 'REAL_ESTATE_LOAD_PROPERTIES'
export const REAL_ESTATE_SET_LOADING = 'REAL_ESTATE_SET_LOADING'
export const REAL_ESTATE_SET_FILTER = 'REAL_ESTATE_SET_FILTER'

export const loadRealEstateProperties = (properties: any[]) => ({
  type: REAL_ESTATE_LOAD_PROPERTIES,
  payload: properties,
})

export const setRealEstateLoading = (loading: boolean) => ({
  type: REAL_ESTATE_SET_LOADING,
  payload: loading,
})

export const setRealEstateFilter = (filter: string) => ({
  type: REAL_ESTATE_SET_FILTER,
  payload: filter,
})

export const REAL_ESTATE_SEARCH_BY_LOCATION = 'REAL_ESTATE_SEARCH_BY_LOCATION'
export const REAL_ESTATE_SET_SEARCH_RESULTS = 'REAL_ESTATE_SET_SEARCH_RESULTS'

export const searchRealEstateByLocation = (location: string) => ({
  type: REAL_ESTATE_SEARCH_BY_LOCATION,
  payload: location,
})

export const setRealEstateSearchResults = (results: any[]) => ({
  type: REAL_ESTATE_SET_SEARCH_RESULTS,
  payload: results,
})
