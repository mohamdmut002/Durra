import { PEAR_UNIT } from './shapes'

// صورة داخل نافذة بشكل حجر البير كت مع خط فضي رفيع حولها
export default function PearImage({ src, alt, className = '', position = '50% 50%', children }) {
  return (
    <div className={`pear ${className}`}>
      <img src={src} alt={alt} style={{ objectPosition: position }} />
      <svg className="pear-line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        <path d={PEAR_UNIT} vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </div>
  )
}
