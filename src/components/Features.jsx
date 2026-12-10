import { features } from '../data/site'
import { FeatureIcon } from './Icons'

export default function Features() {
  return (
    <section className="why" id="why" aria-labelledby="why-title">
      <div className="container why-grid">
        <div className="why-photo">
          <img src="images/dress.jpg" alt="تفصيل فيونكة الأورغنزا على ظهر الفستان" loading="lazy" />
        </div>
        <div className="why-body">
          <h2 id="why-title">{features.title}</h2>
          <ul className="why-list">
            {features.items.map((f) => (
              <li key={f.title}>
                <span className="why-ico"><FeatureIcon name={f.icon} /></span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
