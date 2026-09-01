import { useState } from 'react'

const FilterBar = () => {
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [location, setLocation] = useState('')

  return (
    <form
      className="filter-form"
      onSubmit={e => e.preventDefault()}
    >
      <select
        className="filter-field"
        value={type}
        onChange={e => setType(e.target.value)}
      >
        <option value="">Property Type</option>
        <option value="plot">Plot</option>
        <option value="villa">Villa</option>
        <option value="apartment">Apartment</option>
      </select>
      <select
        className="filter-field"
        value={budget}
        onChange={e => setBudget(e.target.value)}
      >
        <option value="">Budget Range</option>
        <option value="20-40">₹20L – ₹40L</option>
        <option value="40-80">₹40L – ₹80L</option>
        <option value="80+">₹80L+</option>
      </select>
      <select
        className="filter-field"
        value={location}
        onChange={e => setLocation(e.target.value)}
      >
        <option value="">Location</option>
        <option value="bongloor">Bongloor</option>
        <option value="adibatla">Adibatla</option>
        <option value="pharma-city">Pharma City</option>
      </select>
      <button type="submit" className="primary-button filter-button">
        Search
      </button>
    </form>
  )
}

export default FilterBar
