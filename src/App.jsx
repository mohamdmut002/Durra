import { useCallback, useEffect, useState } from 'react'
import { invitations, indexFromHash } from './data/invitations'
import { prefersReducedMotion } from './hooks/hooks'
import SvgDefs from './components/SvgDefs'
import Intro from './components/Intro'
import Header from './components/Header'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Occasions from './components/Occasions'
import Marketing from './components/Marketing'
import Features from './components/Features'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import InvitationPreview from './components/InvitationPreview'

const skipIntro = () => {
  try {
    if (prefersReducedMotion()) return true
    if (indexFromHash() !== null) return true
    if (sessionStorage.getItem('darra-intro')) return true
  } catch { /* ignore */ }
  return false
}

const setUrl = (hash, push) => {
  try {
    const url = hash || window.location.pathname + window.location.search
    push ? window.history.pushState({ inv: true }, '', url) : window.history.replaceState(hash ? { inv: true } : null, '', url)
  } catch {
    window.location.hash = hash
  }
}

export default function App() {
  const [active, setActive] = useState(indexFromHash)
  const [introDone, setIntroDone] = useState(skipIntro)

  // جاهزية الصفحة: تبدأ حركة الهيرو بعد انتهاء الافتتاحية
  useEffect(() => {
    document.documentElement.classList.toggle('ready', introDone)
  }, [introDone])

  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem('darra-intro', '1') } catch { /* ignore */ }
    setIntroDone(true)
  }, [])

  // الرابط المباشر للدعوة + زر الرجوع في المتصفح
  useEffect(() => {
    const sync = () => setActive(indexFromHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync) }
  }, [])

  const open = (i) => { setUrl(`#/invite/${invitations[i].id}`, true); setActive(i) }

  const step = useCallback((delta) => {
    setActive((cur) => {
      if (cur === null) return cur
      const n = (cur + delta + invitations.length) % invitations.length
      setUrl(`#/invite/${invitations[n].id}`, false)
      return n
    })
  }, [])

  const close = useCallback(() => {
    if (window.history.state && window.history.state.inv) window.history.back()
    else { setUrl('', false); setActive(null) }
  }, [])

  return (
    <>
      <SvgDefs />
      {!introDone && <Intro onDone={finishIntro} />}
      <Header />
      <main>
        <Hero />
        <Gallery onOpen={open} />
        <Occasions />
        <Marketing />
        <Features />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      {active !== null && <InvitationPreview index={active} onClose={close} onStep={step} />}
    </>
  )
}
