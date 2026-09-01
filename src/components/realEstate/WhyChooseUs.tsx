const points = [
  '100% Trusted & Verified Listings',
  'Local Hyderabad Expertise',
  'Fast Response & Support',
  'Transparent Pricing',
]

const WhyChooseUs = () => (
  <section className="why-choose">
    <h2>Why Choose Us?</h2>
    <ul className="why-choose__list">
      {points.map((p, i) => (
        <li key={i}>
          <span className="checkmark">✔</span>
          <span>{p}</span>
        </li>
      ))}
    </ul>
  </section>
)

export default WhyChooseUs
