import { useEffect, useState } from 'react'
import { PEAR_100 } from './shapes'
import { BRAND } from '../data/site'

// الحركة الافتتاحية: يُرسم الحجر ثم نعبر من خلاله إلى الموقع (أقل من ثلاث ثوانٍ)
export default function Intro({ onDone }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOut(true), 2100)
    const b = setTimeout(onDone, 3100)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])

  return (
    <div className={`intro${out ? ' is-out' : ''}`} aria-hidden="true">
      <div className="intro-in">
        <svg className="intro-gem" viewBox="0 0 100 130">
          <path d={PEAR_100} pathLength="1" />
          <path d="M50 36L66 58L63 86L50 98L37 86L34 58Z" pathLength="1" className="intro-table" />
        </svg>
        <p className="intro-name">{BRAND}</p>
      </div>
    </div>
  )
}
