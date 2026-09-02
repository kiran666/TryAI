import { realEstateMock } from '../../mocks/realEstate'

const WhyChooseUs = () => {
  const { whyChooseUs } = realEstateMock

  return (
    <section className="why-choose">
      <h2>Why Choose Us?</h2>
      <ul className="why-choose__list">
        {whyChooseUs.map((p, i) => (
          <li key={`${p}-${i}`}>
            <span className="checkmark">✔</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WhyChooseUs
