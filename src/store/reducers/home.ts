import { HOME_LOAD_DATA, HOME_SET_LOADING } from '../actions/home'

interface HomeState {
  data: any
  loading: boolean
}

const initialState: HomeState = {
  data: null,
  loading: false,
}

export const homeReducer = (state = initialState, action: any): HomeState => {
  switch (action.type) {
    case HOME_LOAD_DATA:
      return {
        ...state,
        data: action.payload,
      }
    case HOME_SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      }
    default:
      return state
  }
}

export default homeReducer
