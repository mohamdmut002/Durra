import { useEffect, useState } from 'react'
import { WA_URL } from '../data/site'
import { WhatsAppIcon } from './Icons'

// أيقونة واتساب عائمة تظهر بعد بدء التصفح
export default function WhatsAppFab() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const f = () => setOn(window.scrollY > 240)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <a
      className={`fab${on ? ' is-on' : ''}`}
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصلوا معنا على الواتساب"
      tabIndex={on ? 0 : -1}
    >
      <WhatsAppIcon size={30} />
    </a>
  )
}
