import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../../components/Breadcrumbs'
import '../../styles/PostProperty.scss'

const STORAGE_KEY = 'punadhi_property_submissions'

type Submission = {
  id: string
  ownerName: string
  phone: string
  email: string
  propertyTitle: string
  propertyType: string
  city: string
  price: string
  bedrooms: string
  bathrooms: string
  address: string
  description: string
  status: 'pending_review' | 'payment_pending' | 'approved' | 'rejected'
  paymentVerified: boolean
  createdAt: string
}

const initialForm = {
  ownerName: '',
  phone: '',
  email: '',
  propertyTitle: '',
  propertyType: 'villa',
  city: '',
  price: '',
  bedrooms: '',
  bathrooms: '',
  address: '',
  description: '',
}

const PostProperty = () => {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const newSubmission: Submission = {
      id: Date.now().toString(),
      ...form,
      status: 'pending_review',
      paymentVerified: false,
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Submission[]
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newSubmission, ...existing]))

    setMessage('Your property has been submitted successfully. It is now pending admin review and payment verification.')
    setForm(initialForm)
  }

  return (
    <div className="post-page">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px 0' }}>
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Post Property' }]} />
      </div>
      <div className="post-shell">
        <div className="post-header">
          <div>
            <p className="eyebrow">Punadhi</p>
            <h1>List your property</h1>
          </div>
          <Link to="/" className="secondary-link">Back to home</Link>
        </div>

        <div className="post-panel">
          <form className="post-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Owner name
                <input name="ownerName" value={form.ownerName} onChange={handleChange} required />
              </label>

              <label>
                Phone
                <input name="phone" type="tel" value={form.phone} onChange={handleChange} required />
              </label>

              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </label>

              <label>
                Property type
                <select name="propertyType" value={form.propertyType} onChange={handleChange}>
                  <option value="villa">Villa</option>
                  <option value="apartment">Apartment</option>
                  <option value="plot">Plot</option>
                  <option value="commercial">Commercial</option>
                </select>
              </label>

              <label>
                Property title
                <input name="propertyTitle" value={form.propertyTitle} onChange={handleChange} required />
              </label>

              <label>
                City
                <input name="city" value={form.city} onChange={handleChange} required />
              </label>

              <label>
                Price
                <input name="price" value={form.price} onChange={handleChange} required />
              </label>

              <label>
                Bedrooms
                <input name="bedrooms" value={form.bedrooms} onChange={handleChange} required />
              </label>

              <label>
                Bathrooms
                <input name="bathrooms" value={form.bathrooms} onChange={handleChange} required />
              </label>

              <label className="full-width">
                Full address
                <input name="address" value={form.address} onChange={handleChange} required />
              </label>

              <label className="full-width">
                Description
                <textarea name="description" rows={5} value={form.description} onChange={handleChange} required />
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-button">Submit for review</button>
              <Link to="/real-estate" className="secondary-link dark">Browse listings</Link>
            </div>
          </form>

          {message && <div className="status-banner">{message}</div>}
        </div>
      </div>
    </div>
  )
}

export default PostProperty
