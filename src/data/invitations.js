// ============================================================
// بيانات نماذج الدعوات. لإضافة دعوة جديدة انسخوا أحد العناصر وغيّروا القيم.
// theme: lavender | sapphire | pearl  (التصميم البصري للدعوة)
// الأسماء والمواعيد والأماكن هنا أمثلة تجريبية وليست مناسبات حقيقية.
// ============================================================

export const invitations = [
  {
    id: 'mohammed-lina',
    theme: 'lavender',
    style: 'لافندر الحرير',
    groom: 'محمد',
    bride: 'لينا',
    kicker: 'بكل الحب ندعوكم لحضور حفل زفاف',
    weekday: 'السبت',
    day: '٢٠',
    month: 'فبراير',
    year: '٢٠٢٧',
    time: '٨:٠٠ مساءً',
    iso: '2027-02-20T20:00:00+04:00',
    venue: 'قصر الإمارات ماندارين أورينتال',
    city: 'أبوظبي',
    mapQuery: 'Emirates Palace Mandarin Oriental Abu Dhabi',
  },
  {
    id: 'abdullah-maryam',
    theme: 'sapphire',
    style: 'الياقوت الأزرق',
    groom: 'عبدالله',
    bride: 'مريم',
    kicker: 'يتشرف آل العروسين بدعوتكم لحضور حفل زفاف',
    weekday: 'الاثنين',
    day: '١٥',
    month: 'مارس',
    year: '٢٠٢٧',
    time: '٧:٣٠ مساءً',
    iso: '2027-03-15T19:30:00+04:00',
    venue: 'فندق إرث أبوظبي',
    city: 'أبوظبي',
    mapQuery: 'Erth Hotel Abu Dhabi',
  },
  {
    id: 'ahmad-noor',
    theme: 'pearl',
    style: 'اللؤلؤ والشامبين',
    groom: 'أحمد',
    bride: 'نور',
    kicker: 'تشرفونا بحضوركم فرحتنا',
    weekday: 'السبت',
    day: '١٠',
    month: 'أبريل',
    year: '٢٠٢٧',
    time: '٩:٠٠ مساءً',
    iso: '2027-04-10T21:00:00+04:00',
    venue: 'فندق ريتز كارلتون أبوظبي',
    city: 'أبوظبي',
    mapQuery: 'The Ritz-Carlton Abu Dhabi, Grand Canal',
  },
]

export const mapsUrl = (d) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.mapQuery)}`

// رابط الدعوة القابل للنسخ والمشاركة (يعمل على أي استضافة ثابتة)
export const shareUrl = (id) => `${window.location.href.split('#')[0]}#/invite/${id}`

export const indexFromHash = () => {
  const m = window.location.hash.match(/^#\/invite\/([\w-]+)/)
  if (!m) return null
  const i = invitations.findIndex((x) => x.id === m[1])
  return i < 0 ? null : i
}

// يضيف المدينة فقط إذا لم تكن مذكورة في اسم المكان (لتفادي «فندق إرث أبوظبي، أبوظبي»)
export const placeLine = (d) => (d.venue.includes(d.city) ? d.venue : `${d.venue}، ${d.city}`)

const ar = (n) => n.toLocaleString('ar-EG')

// "باقي ٧٢ يوماً" بصياغة عربية صحيحة، أو null إذا انتهى الموعد
export const daysLabel = (iso) => {
  const n = Math.ceil((new Date(iso).getTime() - Date.now()) / 864e5)
  if (!(n > 0)) return null
  if (n === 1) return 'باقي يوم واحد'
  if (n === 2) return 'باقي يومان'
  if (n <= 10) return `باقي ${ar(n)} أيام`
  return `باقي ${ar(n)} يوماً`
}
