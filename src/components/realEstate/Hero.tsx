import { realEstateMock } from '../../mocks/realEstate'

const Hero = () => {
  const { hero } = realEstateMock

  return (
    <section className="listing-hero">
      <div className="listing-hero__content">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>
        <div className="listing-hero__actions">
          <a href="#properties" className="primary-button">
            {hero.primaryButton}
          </a>
          <button type="button" className="secondary-link light">
            {hero.secondaryButton}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
