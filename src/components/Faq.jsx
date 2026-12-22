import { faq } from '../data/faq'
import './Faq.css'

export default function Faq() {
  return (
    <section className="section section--soft faq" id="faq">
      <div className="container">
        <h2 className="section-title">Часті питання</h2>
        <div className="faq__list">
          {faq.map((item, i) => (
            <details className="faq__item" key={i} open={i === 0}>
              <summary className="faq__q">{item.q}</summary>
              <p className="faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
