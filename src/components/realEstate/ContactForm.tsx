import { useState } from 'react'

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', phone: '', interest: '' })

  return (
    <section className="contact-section">
      <h2>Contact Us</h2>
      <form className="contact-form" onSubmit={e => e.preventDefault()}>
        <input
          className="field"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />
        <input
          className="field"
          type="tel"
          placeholder="Phone"
          value={form.phone}
          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        />
        <select
          className="field"
          value={form.interest}
          onChange={e => setForm(f => ({ ...f, interest: e.target.value }))}
        >
          <option value="">Interested In</option>
          <option value="plot">Plot</option>
          <option value="villa">Villa</option>
          <option value="apartment">Apartment</option>
        </select>
        <button type="submit" className="primary-button submit-button">
          Submit
        </button>
      </form>
    </section>
  )
}

export default ContactForm
