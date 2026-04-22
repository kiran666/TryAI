import { createStore, combineReducers } from 'redux'
import homeReducer from './reducers/home'
import realEstateReducer from './reducers/realEstate'

const rootReducer = combineReducers({
  home: homeReducer,
  realEstate: realEstateReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const store = createStore(rootReducer)

export default store
