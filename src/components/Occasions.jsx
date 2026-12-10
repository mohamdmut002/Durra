import { occasions } from '../data/site'
import { OccasionArt } from './Icons'

export default function Occasions() {
  return (
    <section className="occ" id="occasions" aria-labelledby="occ-title">
      <div className="container">
        <header className="sec-head sec-head--center">
          <h2 id="occ-title">{occasions.title}</h2>
          <p>{occasions.text}</p>
        </header>
        <ul className="occ-grid">
          {occasions.items.map((o) => (
            <li key={o.id} className={`occ-tile tone-${o.tone}`}>
              <OccasionArt kind={o.id} />
              <span className="occ-name">{o.title}</span>
              <span className="occ-text">{o.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
