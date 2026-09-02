import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../../../components/Breadcrumbs'
import '../PostProperty/PostProperty.scss'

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

const loadSubmissions = (): Submission[] => {
  if (typeof window === 'undefined') return []

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]') as Submission[]
  } catch {
    return []
  }
}

const AdminReview = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([])

  useEffect(() => {
    setSubmissions(loadSubmissions())
  }, [])

  const saveSubmissions = (next: Submission[]) => {
    setSubmissions(next)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const updateSubmission = (id: string, updates: Partial<Submission>) => {
    const next = submissions.map((item) => (item.id === id ? { ...item, ...updates } : item))
    saveSubmissions(next)
  }

  return (
    <div className="post-page admin-page">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px 0' }}>
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Admin Review' }]} />
      </div>
      <div className="post-shell">
        <div className="post-header">
          <div>
            <p className="eyebrow">Admin Review</p>
            <h1>Pending property approvals</h1>
          </div>
          <Link to="/" className="secondary-link">Home</Link>
        </div>

        {submissions.length === 0 ? (
          <div className="empty-state">No listings submitted yet.</div>
        ) : (
          <div className="admin-list">
            {submissions.map((item) => (
              <article key={item.id} className="admin-card">
                <div className="admin-card__header">
                  <div>
                    <h3>{item.propertyTitle}</h3>
                    <p>{item.city} • {item.propertyType}</p>
                  </div>
                  <span className={`status-badge status-${item.status}`}>
                    {item.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="admin-meta">
                  <span>Owner: {item.ownerName}</span>
                  <span>Phone: {item.phone}</span>
                  <span>Email: {item.email}</span>
                  <span>Price: {item.price}</span>
                  <span>Bedrooms: {item.bedrooms}</span>
                  <span>Bathrooms: {item.bathrooms}</span>
                </div>

                <p className="admin-address">{item.address}</p>
                <p className="admin-description">{item.description}</p>

                <div className="admin-actions">
                  <button
                    className="small-button"
                    onClick={() => updateSubmission(item.id, { paymentVerified: true, status: 'payment_pending' })}
                  >
                    {item.paymentVerified ? 'Payment Verified' : 'Verify Payment'}
                  </button>

                  <button
                    className="small-button approve"
                    onClick={() => updateSubmission(item.id, { status: 'approved' })}
                    disabled={!item.paymentVerified}
                  >
                    Approve
                  </button>

                  <button
                    className="small-button reject"
                    onClick={() => updateSubmission(item.id, { status: 'rejected' })}
                  >
                    Reject
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminReview
