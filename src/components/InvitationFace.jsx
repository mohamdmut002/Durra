import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import Bow from './Bow'
import Gem from './Gem'

// ------------------------------------------------------------------
// وجه الدعوة: ثلاثة تصاميم مختلفة تماماً (لافندر، ياقوت، لؤلؤ).
// كل المقاسات بوحدة cqw، فيكبر الوجه ويصغر بنفس النسب في المعرض وفي المعاينة.
// ------------------------------------------------------------------

const R = ({ i, className = '', children }) => (
  <div className={`iv-r ${className}`} style={{ '--i': i }}>{children}</div>
)

// أرقام عشوائية ثابتة (لا تتغير بين العرضين)
function makeDots(n, seed, y0, y1) {
  let s = seed
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  return Array.from({ length: n }, () => ({
    x: 5 + rnd() * 90,
    y: y0 + rnd() * (y1 - y0),
    s: 0.9 + rnd() * 1.5,
    t: 2.4 + rnd() * 3.2,
    dl: rnd() * 4,
  }))
}

const Dots = ({ dots, className }) => (
  <div className={className} aria-hidden="true">
    {dots.map((p, k) => (
      <i key={k} style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s}cqw`, height: `${p.s}cqw`, '--t': `${p.t}s`, '--dl': `${p.dl}s` }} />
    ))}
  </div>
)

// حافة الكشكشة العلوية (مستوحاة من أكتاف الفستان)
function scallop(n, y) {
  const w = 100 / n
  let d = `M0 0H100V${y}`
  for (let k = 1; k <= n; k++) d += `A${w / 2} ${(w * 0.46).toFixed(2)} 0 0 1 ${(100 - k * w).toFixed(2)} ${y}`
  return `${d}Z`
}

// سلسلة لؤلؤ تتبع أي مسار
function PearlStrand({ d, step = 3.3, r = 1.15 }) {
  const path = useRef(null)
  const [pts, setPts] = useState([])
  useLayoutEffect(() => {
    const p = path.current
    if (!p) return
    const len = p.getTotalLength()
    const n = Math.max(8, Math.round(len / step))
    setPts(Array.from({ length: n }, (_, k) => {
      const q = p.getPointAtLength((k * len) / n)
      return [q.x, q.y]
    }))
  }, [d, step])
  return (
    <g>
      <path ref={path} d={d} fill="none" stroke="#C9C2D6" strokeWidth=".22" opacity=".8" />
      {pts.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={r} fill="url(#pearlG)" />)}
    </g>
  )
}

// ---------- 1) لافندر الحرير ----------
function Lavender({ d }) {
  const dots = useMemo(() => makeDots(26, 7, 30, 96), [])
  return (
    <>
      <div className="iv-folds" aria-hidden="true" />
      <svg className="iv-art" viewBox="0 0 100 143" aria-hidden="true">
        <path d={scallop(9, 10)} fill="#fff" fillOpacity=".5" />
        <path d={scallop(7, 6)} fill="#fff" fillOpacity=".75" />
        <path d="M5 24V138H95V24" fill="none" stroke="#fff" strokeWidth=".4" strokeOpacity=".9" />
        <path d="M8 27V135H92V27" fill="none" stroke="#fff" strokeWidth=".2" strokeOpacity=".7" />
      </svg>
      <Dots dots={dots} className="iv-dots" />
      <div className="iv-body">
        <R i={0} className="iv-bow"><Bow /></R>
        <R i={1} className="iv-kicker">{d.kicker}</R>
        <R i={2} className="iv-name">{d.groom}</R>
        <R i={3} className="iv-and">و</R>
        <R i={4} className="iv-name">{d.bride}</R>
        <R i={5} className="iv-pearls"><i /><i /><i /></R>
        <R i={6} className="iv-date">{d.weekday} {d.day} {d.month} {d.year}</R>
        <R i={7} className="iv-time">الساعة {d.time}</R>
        <R i={8} className="iv-venue">{d.venue}{d.venue.includes(d.city) ? null : <><br />{d.city}</>}</R>
      </div>
    </>
  )
}

// ---------- 2) الياقوت الأزرق ----------
function Sapphire({ d }) {
  const dots = useMemo(() => makeDots(22, 11, 4, 96), [])
  return (
    <>
      <Dots dots={dots} className="iv-sky" />
      <svg className="iv-art" viewBox="0 0 100 143" aria-hidden="true">
        <polygon points="6,12 12,6 88,6 94,12 94,131 88,137 12,137 6,131" fill="none" stroke="#C6CCDC" strokeWidth=".35" />
        <polygon points="9,13.5 13.5,9 86.5,9 91,13.5 91,129.5 86.5,134 13.5,134 9,129.5" fill="none" stroke="#C6CCDC" strokeWidth=".18" strokeOpacity=".8" />
        <g fill="#DCE6FF">
          <path d="M50 3.2l2.6 2.8-2.6 2.8-2.6-2.8z" />
          <path d="M50 134.2l2.6 2.8-2.6 2.8-2.6-2.8z" />
        </g>
      </svg>
      <div className="iv-body">
        <div className="iv-grp">
          <R i={0} className="iv-gem"><Gem /></R>
          <R i={1} className="iv-kicker">{d.kicker}</R>
        </div>
        <div className="iv-grp">
          <R i={2} className="iv-name">{d.groom}</R>
          <R i={3} className="iv-dia"><span /></R>
          <R i={4} className="iv-name">{d.bride}</R>
        </div>
        <div className="iv-grp">
          <R i={5} className="iv-date">
            <small>{d.weekday}</small>
            <b>{d.day} {d.month} {d.year}</b>
          </R>
          <R i={6} className="iv-time">الساعة {d.time}</R>
        </div>
        <R i={7} className="iv-venue">{d.venue}{d.venue.includes(d.city) ? null : <><br />{d.city}</>}</R>
      </div>
    </>
  )
}

// ---------- 3) اللؤلؤ والشامبين ----------
const ARCH = 'M12 137A6 6 0 0 1 6 131V50A44 44 0 0 1 94 50V131A6 6 0 0 1 88 137Z'
function Pearl({ d }) {
  return (
    <>
      <svg className="iv-art" viewBox="0 0 100 143" aria-hidden="true">
        <PearlStrand d={ARCH} />
        <use href="#sprig" x="11" y="97" width="22" height="40" style={{ color: '#6D7DBA' }} />
      </svg>
      <div className="iv-body">
        <R i={0} className="iv-kicker">{d.kicker}</R>
        <R i={1} className="iv-name">{d.groom}</R>
        <R i={2} className="iv-and">و</R>
        <R i={3} className="iv-name">{d.bride}</R>
        <R i={4} className="iv-time">الساعة {d.time}</R>
        <R i={5} className="iv-venue">{d.venue}{d.venue.includes(d.city) ? null : <><br />{d.city}</>}</R>
      </div>
      <R i={6} className="iv-vdate">{d.day} {d.month} {d.year}</R>
    </>
  )
}

const FACES = { lavender: Lavender, sapphire: Sapphire, pearl: Pearl }

export default function InvitationFace({ d, animate = false, children }) {
  const Face = FACES[d.theme]
  return (
    <div className="iv-shell">
      <div className={`iv iv--${d.theme}${animate ? ' iv--anim' : ''}`}>
        <Face d={d} />
        {children}
      </div>
    </div>
  )
}
