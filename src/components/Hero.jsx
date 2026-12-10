import { useRef } from 'react'
import { hero, waWithText } from '../data/site'
import { useParallax } from '../hooks/hooks'
import PearImage from './PearImage'

export default function Hero() {
  const art = useRef(null)
  useParallax(art, 0.07)

  return (
    <section className="hero" id="top">
      <div className="hero-in">
        <div className="hero-text">
          <h1 className="hero-title">
            {hero.lines.map((l, i) => (
              <span className="hl" key={l}><span style={{ '--i': i }}>{l}</span></span>
            ))}
          </h1>
          <p className="hero-lead">{hero.lead}</p>
          <div className="hero-cta">
            <a className="btn btn--primary" href="#gallery">{hero.primary}</a>
            <a className="btn btn--ghost" href={waWithText(hero.orderMessage)} target="_blank" rel="noopener noreferrer">
              {hero.secondary}
            </a>
          </div>
        </div>

        <div className="hero-art" ref={art}>
          <svg className="hero-outline" viewBox="0 0 400 510" aria-hidden="true">
            <polygon points="0,28 28,0 372,0 400,28 400,482 372,510 28,510 0,482" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="hero-dress">
            <img src="images/dress.jpg" alt="فستان زفاف بلون أزرق لافندر مع فيونكة كبيرة وذيل طويل" fetchpriority="high" />
          </div>
          <PearImage className="hero-ring" src="images/ring.webp" alt="خاتم ألماس بحجر أزرق بقطع البير كت" position="50% 52%">
            <span className="spark" style={{ top: '34%', left: '38%', '--d': '0s' }} />
            <span className="spark spark--s" style={{ top: '52%', left: '64%', '--d': '1.4s' }} />
            <span className="spark spark--s" style={{ top: '62%', left: '34%', '--d': '2.6s' }} />
          </PearImage>
        </div>
      </div>
    </section>
  )
}
