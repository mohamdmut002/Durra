import { PEAR_100 } from './shapes'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const WhatsAppIcon = ({ size = 28 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M20.5 3.5A11.8 11.8 0 0 0 .2 17.7L0 24l6.4-1.7A11.8 11.8 0 1 0 20.5 3.5zm-8.6 18.3a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.4 4.7zm5.4-7.3c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6a.6.6 0 0 0 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1.1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.6.9 3.5.8a3 3 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z" />
  </svg>
)

export const PearMark = ({ size = 22 }) => (
  <svg viewBox="0 0 100 130" width={size} height={size * 1.3} aria-hidden="true">
    <path d={PEAR_100} fill="currentColor" />
    <path d="M50 30 66 58 60 90H40l-6-32Z" fill="#fff" opacity=".35" />
  </svg>
)

export const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const CopyIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...line} aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
)
export const ShareIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...line} aria-hidden="true"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.2 10.9l7.6-4.4M8.2 13.1l7.6 4.4" /></svg>
)
export const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...line} aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
)
export const ReplayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...line} aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
)

const F = {
  gem: <><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20M9 3l-3 6 6 12 6-12-3-6" /></>,
  pen: <><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 6l3 3" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="M8.2 10.9l7.6-4.4M8.2 13.1l7.6 4.4" /></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></>,
}
export const FeatureIcon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="28" height="28" {...line} aria-hidden="true">{F[name]}</svg>
)

// رسومات صغيرة لكل مناسبة (خطوط رفيعة بلون النص)
const star = (x, y, s = 1) => `M${x} ${y - 6 * s}l${1.6 * s} ${4.4 * s} ${4.4 * s} ${1.6 * s}-${4.4 * s} ${1.6 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}-${4.4 * s}-${4.4 * s}-${1.6 * s} ${4.4 * s}-${1.6 * s}z`

const O = {
  wedding: (
    <>
      <circle cx="46" cy="72" r="24" /><circle cx="74" cy="72" r="24" />
      <path d="M60 22l8 11-8 15-8-15z" fill="currentColor" fillOpacity=".15" />
      <path d={star(96, 28, 0.9)} /><path d={star(22, 36, 0.7)} />
    </>
  ),
  engagement: (
    <>
      <circle cx="60" cy="80" r="27" />
      <path d="M60 18C66 30 78 38 78 52c0 10-8 17-18 17s-18-7-18-17c0-14 12-22 18-34z" fill="currentColor" fillOpacity=".15" />
      <path d="M60 32l7 11-3 14H56l-3-14z" />
      <path d={star(100, 40, 0.8)} /><path d={star(20, 52, 0.7)} />
    </>
  ),
  graduation: (
    <>
      <path d="M60 30l50 22-50 22-50-22z" fill="currentColor" fillOpacity=".15" />
      <path d="M32 64v18c0 10 56 10 56 0V64" />
      <path d="M104 56v30" /><path d="M104 86v10" strokeWidth="3" />
      <path d={star(24, 28, 0.8)} />
    </>
  ),
  birthday: (
    <>
      <rect x="20" y="76" width="80" height="26" rx="7" fill="currentColor" fillOpacity=".15" />
      <rect x="34" y="54" width="52" height="22" rx="7" />
      <path d="M20 88c8 6 14-6 20 0s12-6 20 0 14-6 20 0" />
      <path d="M60 54V38" /><path d="M60 24c-6 7-5 12 0 12s6-5 0-12z" fill="currentColor" fillOpacity=".3" />
      <path d={star(26, 34, 0.8)} /><path d={star(96, 40, 0.7)} />
    </>
  ),
  newborn: (
    <>
      <path d="M74 22A40 40 0 1 0 100 88A32 32 0 1 1 74 22z" fill="currentColor" fillOpacity=".15" />
      <path d={star(92, 38, 1)} /><path d={star(104, 66, 0.7)} /><path d={star(24, 28, 0.7)} />
    </>
  ),
  special: (
    <>
      <path d="M28 46l14-18h36l14 18-32 50z" fill="currentColor" fillOpacity=".12" />
      <path d="M28 46h64M42 28l8 18 10-18 10 18 8-18M50 46l10 50 10-50" />
      <path d={star(100, 24, 1)} /><path d={star(20, 30, 0.8)} /><path d={star(96, 84, 0.7)} />
    </>
  ),
}
export const OccasionArt = ({ kind }) => (
  <svg viewBox="0 0 120 120" {...line} strokeWidth="1.6" aria-hidden="true">{O[kind]}</svg>
)
