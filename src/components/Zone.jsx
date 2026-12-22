import { areas, hours } from '../data/site'
import './Zone.css'

export default function Zone() {
  return (
    <section className="section zone" id="zone">
      <div className="container">
        <h2 className="section-title">Де працюємо</h2>
        <p className="section-subtitle">
          Виклик сантехніка додому по Києву та Київській області — {hours}
        </p>
        <ul className="zone__list">
          {areas.map((a) => (
            <li className="zone__item" key={a}>{a}</li>
          ))}
          <li className="zone__item zone__item--more">та інші міста області</li>
        </ul>
      </div>
    </section>
  )
}
