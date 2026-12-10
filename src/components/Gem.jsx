import { useId } from 'react'
import { PEAR_100 } from './shapes'

const FACETS = [
  ['M50 2L25 38L34 58L50 36Z', 0.22],
  ['M50 2L50 36L66 58L75 38Z', 0.55],
  ['M25 38L8 84L34 58Z', 0.1],
  ['M75 38L92 84L66 58Z', 0.34],
  ['M34 58L8 84L20 116.5L37 86Z', 0.08],
  ['M66 58L92 84L80 116.5L63 86Z', 0.26],
  ['M37 86L20 116.5L50 128L50 98Z', 0.16],
  ['M63 86L80 116.5L50 128L50 98Z', 0.42],
  ['M50 36L66 58L63 86L50 98L37 86L34 58Z', 0.3],
]

// حجر ياقوتي بقطع البير كت مرسوم بالأوجه
export default function Gem({ className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={`gem ${className}`} viewBox="0 0 100 130" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1=".2" y1="0" x2=".8" y2="1">
          <stop offset="0" stopColor="#8EC4FF" />
          <stop offset=".5" stopColor="#2B78C4" />
          <stop offset="1" stopColor="#173A7A" />
        </linearGradient>
      </defs>
      <path d={PEAR_100} fill={`url(#${id})`} />
      {FACETS.map(([d, o], i) => (
        <path key={i} d={d} fill="#fff" fillOpacity={o} stroke="#fff" strokeOpacity=".55" strokeWidth=".5" />
      ))}
      <path d={PEAR_100} fill="none" stroke="#DCE6FF" strokeWidth="1.2" />
    </svg>
  )
}
