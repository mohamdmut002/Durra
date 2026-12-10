import { useId } from 'react'

// فيونكة الأورغنزا المستوحاة من ظهر الفستان. ألوانها تتغير عبر متغيرات CSS:
// --bow-a و --bow-b و --bow-line
export default function Bow({ className = '' }) {
  const id = useId().replace(/:/g, '')
  const stroke = { stroke: 'var(--bow-line, rgba(255,255,255,.75))' }
  return (
    <svg className={`bow ${className}`} viewBox="0 0 240 140" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--bow-a, #F1F3FD)' }} />
          <stop offset="1" style={{ stopColor: 'var(--bow-b, #9FADE4)' }} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} strokeWidth="1" style={stroke}>
        <path d="M116 76C104 100 88 118 70 134L98 128L114 104Z" />
        <path d="M124 76C136 100 152 118 170 134L142 128L126 104Z" />
        <path d="M120 70C96 18 22 8 14 50C8 90 82 98 120 70Z" />
        <path d="M120 70C144 18 218 8 226 50C232 90 158 98 120 70Z" />
        <rect x="106" y="54" width="28" height="32" rx="12" />
      </g>
      <g fill="none" strokeWidth=".8" opacity=".85" style={stroke}>
        <path d="M110 66C88 40 52 28 24 42" />
        <path d="M110 74C84 80 50 78 28 62" />
        <path d="M130 66C152 40 188 28 216 42" />
        <path d="M130 74C156 80 190 78 212 62" />
        <path d="M120 58V84" />
      </g>
    </svg>
  )
}
