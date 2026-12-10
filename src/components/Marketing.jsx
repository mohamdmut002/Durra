import { useEffect, useRef } from 'react'
import { marketing, hero, waWithText } from '../data/site'

// عبارات تسويقية تُضيء واحدة تلو الأخرى أثناء التمرير
export default function Marketing() {
  const box = useRef(null)

  useEffect(() => {
    const lines = box.current?.querySelectorAll('.mk-line')
    if (!lines) return
    if (!('IntersectionObserver' in window)) { lines.forEach((l) => l.classList.add('lit')); return }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle('lit', e.isIntersecting)),
      { rootMargin: '-42% 0px -42% 0px' },
    )
    lines.forEach((l) => io.observe(l))
    return () => io.disconnect()
  }, [])

  return (
    <div className="mk-wrap">
      <section className="mk" aria-label="رسالتنا">
        <div className="mk-in" ref={box}>
          {marketing.lines.map((l) => (
            <p className="mk-line" key={l}>{l}</p>
          ))}
          <a className="btn btn--light mk-cta" href={waWithText(hero.orderMessage)} target="_blank" rel="noopener noreferrer">
            {marketing.cta}
          </a>
        </div>
      </section>
    </div>
  )
}
