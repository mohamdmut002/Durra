import { useRef } from 'react'
import { gallery } from '../data/site'
import { invitations } from '../data/invitations'
import { useInView } from '../hooks/hooks'
import InvitationFace from './InvitationFace'

function GalleryItem({ d, i, onOpen }) {
  const [ref, seen] = useInView(0.12)
  const face = useRef(null)

  // ميلان خفيف ولمعة تتبع المؤشر (للماوس فقط)
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !face.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    const s = face.current.style
    s.setProperty('--ry', `${((x - 0.5) * -9).toFixed(2)}deg`)
    s.setProperty('--rx', `${((y - 0.5) * 7).toFixed(2)}deg`)
    s.setProperty('--mx', `${(x * 100).toFixed(0)}%`)
    s.setProperty('--my', `${(y * 100).toFixed(0)}%`)
  }
  const onLeave = () => {
    if (!face.current) return
    const s = face.current.style
    s.setProperty('--ry', '0deg')
    s.setProperty('--rx', '0deg')
  }

  return (
    <li ref={ref} className={`gal-item${seen ? ' in' : ''}`} style={{ '--i': i }}>
      <button
        type="button"
        className="gal-card"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        aria-label={`افتح دعوة ${d.groom} و${d.bride} بتصميم ${d.style}`}
      >
        <span className="gal-shadow">
          <span className="gal-face" ref={face}>
            <InvitationFace d={d}><span className="gal-sheen" /></InvitationFace>
          </span>
        </span>
        <span className="gal-cap">
          <span className="gal-style">{d.style}</span>
          <span className="gal-where">{d.venue}</span>
          <span className="gal-open">معاينة كاملة</span>
        </span>
      </button>
    </li>
  )
}

export default function Gallery({ onOpen }) {
  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <header className="sec-head sec-head--center">
          <h2 id="gallery-title">{gallery.title}</h2>
          <p>{gallery.text}</p>
        </header>
        <ul className="gal">
          {invitations.map((d, i) => (
            <GalleryItem key={d.id} d={d} i={i} onOpen={() => onOpen(i)} />
          ))}
        </ul>
        <p className="gal-note">{gallery.note}</p>
      </div>
    </section>
  )
}
