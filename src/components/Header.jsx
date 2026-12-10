import { useEffect, useState } from 'react'
import { BRAND, nav, hero, waWithText } from '../data/site'
import { PearMark } from './Icons'

export default function Header() {
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const f = () => setStuck(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <header className={`hdr${stuck ? ' is-stuck' : ''}`}>
      <a className="brand" href="#top" aria-label={`${BRAND} — الصفحة الرئيسية`}>
        <PearMark />
        <span>{BRAND}</span>
      </a>
      <nav className="hdr-nav" aria-label="التنقل الرئيسي">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>
      <a className="hdr-cta" href={waWithText(hero.orderMessage)} target="_blank" rel="noopener noreferrer">
        اطلبوا دعوتكم
      </a>
    </header>
  )
}
