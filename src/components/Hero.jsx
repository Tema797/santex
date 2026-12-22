import ConsultForm from './ConsultForm'
import Picture from './Picture'
import './Hero.css'

export default function Hero({ onConsult, onCallout }) {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__overlay" />

      <div className="container hero__inner">
        <div className="hero__panel">
          <h1 className="hero__title">
            Сантехнік у Києві<br />та Київській області
          </h1>
          <p className="hero__subtitle">
            Професійні сантехнічні послуги з виїздом майстра щодня з 8:00 до 20:00 — від діагностики до монтажу.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={() => onConsult()}>
              Консультація з майстром
            </button>
            <button className="btn btn--ghost" onClick={() => onCallout()}>
              Технічний виклик майстра
            </button>
          </div>
        </div>

        <div className="hero__card">
          <Picture className="hero__card-photo" src="/images/hero-master.jpg" alt="Сантехнік" loading="eager" />
          <h2 className="hero__card-title">Замовити консультацію</h2>
          <ConsultForm variant="primary" source="hero" type="consult" />
        </div>
      </div>
    </section>
  )
}
