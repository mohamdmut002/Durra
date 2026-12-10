import { BRAND, footer, WA_URL, PHONE_DISPLAY } from '../data/site'
import { PearMark } from './Icons'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-in">
        <div className="ftr-brand">
          <p className="ftr-name"><PearMark size={20} /> {BRAND}</p>
          <p className="ftr-text">{footer.text}</p>
        </div>
        <div className="ftr-contact">
          <p><bdi dir="ltr">{PHONE_DISPLAY}</bdi></p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">{footer.whatsapp}</a>
        </div>
      </div>
      <p className="ftr-rights">{footer.rights}</p>
    </footer>
  )
}
