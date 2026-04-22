import {
  REAL_ESTATE_LOAD_PROPERTIES,
  REAL_ESTATE_SET_LOADING,
  REAL_ESTATE_SET_FILTER,
} from '../actions/realEstate'

interface RealEstateState {
  properties: any[]
  loading: boolean
  filter: string
}

const initialState: RealEstateState = {
  properties: [],
  loading: false,
  filter: '',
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
    default:
      return state
  }
}

export default realEstateReducer
