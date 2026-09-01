import {
  REAL_ESTATE_LOAD_PROPERTIES,
  REAL_ESTATE_SET_LOADING,
  REAL_ESTATE_SET_FILTER,
} from '../actions/realEstate'

interface RealEstateState {
  properties: any[]
  loading: boolean
  filter: string
  searchResults: any[]
  searchLocation: string
}

const initialState: RealEstateState = {
  properties: [],
  loading: false,
  filter: '',
  searchResults: [],
  searchLocation: '',
}

export const realEstateReducer = (
  state = initialState,
  action: any
): RealEstateState => {
  switch (action.type) {
    case REAL_ESTATE_LOAD_PROPERTIES:
      return {
        ...state,
        properties: action.payload,
      }
    case REAL_ESTATE_SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      }
    case REAL_ESTATE_SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      }
    case 'REAL_ESTATE_SEARCH_BY_LOCATION':
      return {
        ...state,
        searchLocation: action.payload,
        loading: true,
      }
    case 'REAL_ESTATE_SET_SEARCH_RESULTS':
      return {
        ...state,
        searchResults: action.payload,
        loading: false,
      }
    default:
      return state
  }
}

export default realEstateReducer
