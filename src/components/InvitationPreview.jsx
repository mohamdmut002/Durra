import { useEffect, useRef, useState } from 'react'
import { invitations, mapsUrl, shareUrl, daysLabel, placeLine } from '../data/invitations'
import { waWithText } from '../data/site'
import { usePrefersReducedMotion } from '../hooks/hooks'
import InvitationFace from './InvitationFace'
import Bow from './Bow'
import { CloseIcon, CopyIcon, PinIcon, ReplayIcon, ShareIcon, WhatsAppIcon } from './Icons'

const ar = (n) => n.toLocaleString('ar-EG')

// معاينة الدعوة بحجم كامل: تُفتح بحركة حلّ الفيونكة ثم تظهر التفاصيل
export default function InvitationPreview({ index, onClose, onStep }) {
  const d = invitations[index]
  const reduced = usePrefersReducedMotion()
  const [opened, setOpened] = useState(false)
  const [toast, setToast] = useState('')
  const root = useRef(null)
  const timers = useRef([])

  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)) }
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }

  // حركة الفتح عند كل دعوة
  useEffect(() => {
    clear()
    setOpened(false)
    later(() => setOpened(true), reduced ? 0 : 1300)
    return clear
  }, [index, reduced])

  // قفل التمرير + إرجاع التركيز عند الإغلاق
  useEffect(() => {
    const prev = document.activeElement
    const html = document.documentElement
    const old = html.style.overflow
    html.style.overflow = 'hidden'
    root.current?.querySelector('.pv-close')?.focus()
    return () => { html.style.overflow = old; prev?.focus?.() }
  }, [])

  // لوحة المفاتيح: Esc للإغلاق، الأسهم للتنقل، Tab محصور داخل النافذة
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose() }
      else if (e.key === 'ArrowLeft') onStep(1)
      else if (e.key === 'ArrowRight') onStep(-1)
      else if (e.key === 'Tab' && root.current) {
        const n = root.current.querySelectorAll('a[href],button:not([disabled])')
        if (!n.length) return
        const first = n[0]
        const last = n[n.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  const say = (msg) => {
    setToast(msg)
    later(() => setToast(''), 2400)
  }

  const copy = async () => {
    const url = shareUrl(d.id)
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const t = document.createElement('textarea')
      t.value = url
      t.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(t)
      t.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      t.remove()
    }
    say('تم نسخ رابط الدعوة')
  }

  const share = async () => {
    try {
      await navigator.share({
        title: `دعوة ${d.groom} و${d.bride}`,
        text: `ندعوكم لحضور حفل زفاف ${d.groom} و${d.bride}`,
        url: shareUrl(d.id),
      })
    } catch { /* أُغلقت نافذة المشاركة */ }
  }

  const replay = () => {
    clear()
    setOpened(false)
    later(() => setOpened(true), 900)
  }

  const days = daysLabel(d.iso)
  const canShare = typeof navigator !== 'undefined' && !!navigator.share

  return (
    <div className="pv" role="dialog" aria-modal="true" aria-label={`معاينة دعوة ${d.groom} و${d.bride}`} ref={root}>
      <button type="button" className="pv-close" onClick={onClose} aria-label="إغلاق المعاينة"><CloseIcon /></button>

      <div className="pv-inner">
        <div className={`pv-stage pv-theme-${d.theme}${opened ? ' is-open' : ''}`}>
          <div className="pv-card">
            <InvitationFace d={d} animate>
              <div className="veil" aria-hidden={opened}>
                <span className="veil-panel veil-l" />
                <span className="veil-panel veil-r" />
                <button type="button" className="veil-bow" onClick={() => setOpened(true)} aria-label="افتحوا الدعوة" tabIndex={opened ? -1 : 0}>
                  <Bow />
                  <span className="veil-hint">المسوا الفيونكة لفتح الدعوة</span>
                </button>
              </div>
            </InvitationFace>
          </div>
        </div>

        <aside className="pv-info">
          <h2 className="pv-title">دعوة {d.groom} و{d.bride}</h2>
          <p className="pv-style">تصميم «{d.style}»</p>

          <dl className="pv-facts">
            <div><dt>الموعد</dt><dd>{d.weekday} {d.day} {d.month} {d.year}، الساعة {d.time}</dd></div>
            <div><dt>المكان</dt><dd>{placeLine(d)}</dd></div>
            {days && <div><dt>المتبقي</dt><dd>{days}</dd></div>}
          </dl>

          <a className="btn btn--light pv-map" href={mapsUrl(d)} target="_blank" rel="noopener noreferrer">
            <PinIcon /> عرض الموقع على Google Maps
          </a>
          <div className="pv-row">
            <button type="button" className="btn btn--outline-light" onClick={copy}><CopyIcon /> نسخ رابط الدعوة</button>
            {canShare && <button type="button" className="btn btn--outline-light" onClick={share}><ShareIcon /> مشاركة</button>}
          </div>
          <a className="btn btn--wa pv-order" href={waWithText(`السلام عليكم، أعجبني تصميم «${d.style}» وأرغب بطلب دعوة بنفس الشكل.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={22} /> اطلبوا هذا التصميم
          </a>

          <div className="pv-pager">
            <button type="button" onClick={() => onStep(-1)}>التصميم السابق</button>
            <span>{ar(index + 1)} / {ar(invitations.length)}</span>
            <button type="button" onClick={() => onStep(1)}>التصميم التالي</button>
          </div>
          <button type="button" className="pv-replay" onClick={replay}><ReplayIcon /> أعيدوا فتح الدعوة</button>
        </aside>
      </div>

      <div className="pv-toast" role="status" aria-live="polite">{toast}</div>
    </div>
  )
}
