import { useState } from 'react'

const FilterBar = () => {
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [location, setLocation] = useState('')
  const [size, setSize] = useState('')

  return (
    <form className="inventory-filter" onSubmit={(e) => e.preventDefault()}>
      <div className="filter-field-wrap">
        <label>Property Type</label>
        <select className="filter-field" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Any</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="plot">Plot</option>
          <option value="commercial">Commercial</option>
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Budget</label>
        <select className="filter-field" value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="">Any</option>
          <option value="20-40">₹20L – ₹40L</option>
          <option value="40-80">₹40L – ₹80L</option>
          <option value="80+">₹80L+</option>
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Location</label>
        <select className="filter-field" value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">Any City</option>
          <option value="bongloor">Bongloor</option>
          <option value="adibatla">Adibatla</option>
          <option value="pharma-city">Pharma City</option>
        </select>
      </div>

      <div className="filter-field-wrap">
        <label>Size</label>
        <select className="filter-field" value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">Any</option>
          <option value="small">Under 1000 sq ft</option>
          <option value="medium">1000 – 2000 sq ft</option>
          <option value="large">2000+ sq ft</option>
        </select>
      </div>

      <button type="submit" className="primary-button filter-button">
        Search Homes
      </button>
    </form>
  )
}

export default FilterBar
