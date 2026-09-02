import { useState } from 'react'
import { realEstateMock } from '../../mocks/realEstate'

const FilterBar = () => {
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [location, setLocation] = useState('')
  const [size, setSize] = useState('')
  const { filters } = realEstateMock

  return (
    <form className="inventory-filter" onSubmit={(e) => e.preventDefault()}>
      <div className="filter-field-wrap">
        <label>Property Type</label>
        <select className="filter-field" value={type} onChange={(e) => setType(e.target.value)}>
          {filters.propertyType.map((option) => (
            <option key={option.value || 'any'} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Budget</label>
        <select className="filter-field" value={budget} onChange={(e) => setBudget(e.target.value)}>
          {filters.budget.map((option) => (
            <option key={option.value || 'any'} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Location</label>
        <select className="filter-field" value={location} onChange={(e) => setLocation(e.target.value)}>
          {filters.location.map((option) => (
            <option key={option.value || 'any'} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Size</label>
        <select className="filter-field" value={size} onChange={(e) => setSize(e.target.value)}>
          {filters.size.map((option) => (
            <option key={option.value || 'any'} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="primary-button filter-button">
        Search Homes
      </button>
    </form>
  )
}

export default FilterBar
