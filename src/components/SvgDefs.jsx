import { PEAR_UNIT } from './shapes'

// تعريفات SVG مشتركة تُرسم مرة واحدة في الصفحة: قص البير كت، اللؤلؤ، وغصن الزخرفة
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="pear-clip" clipPathUnits="objectBoundingBox">
          <path d={PEAR_UNIT} />
        </clipPath>

        <radialGradient id="pearlG" cx=".35" cy=".3" r=".78">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".42" stopColor="#F6F1F6" />
          <stop offset=".8" stopColor="#D9D4E4" />
          <stop offset="1" stopColor="#B7B2CB" />
        </radialGradient>

        <symbol id="sprig" viewBox="0 0 60 110">
          <path d="M8 106C12 76 20 44 46 8" fill="none" stroke="currentColor" strokeWidth="1" />
          <g fill="currentColor" fillOpacity=".22" stroke="currentColor" strokeWidth=".6">
            <path d="M12 83C4 80 0 72 1 66C8 68 12 74 12 83Z" />
            <path d="M12 83C20 82 26 76 27 70C19 70 13 75 12 83Z" />
            <path d="M18.8 59C10 56 6 48 8 42C15 44 19 50 18.8 59Z" />
            <path d="M18.8 59C27 58 33 52 34 46C26 46 20 51 18.8 59Z" />
            <path d="M29.6 34C21 31 17 23 19 17C26 19 30 25 29.6 34Z" />
            <path d="M29.6 34C38 33 44 27 45 21C37 21 31 26 29.6 34Z" />
          </g>
          <g fill="currentColor">
            <circle cx="46" cy="8" r="2.4" />
            <circle cx="51" cy="15" r="1.7" />
            <circle cx="41" cy="4.5" r="1.5" />
          </g>
        </symbol>
      </defs>
    </svg>
  )
}
