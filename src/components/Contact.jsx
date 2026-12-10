import { contact, WA_URL, PHONE_DISPLAY } from '../data/site'
import PearImage from './PearImage'
import { WhatsAppIcon } from './Icons'

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <PearImage className="contact-ring" src="images/ring.webp" alt="خاتم ألماس بحجر أزرق بقطع البير كت" position="50% 52%" />
        <div className="contact-body">
          <h2 id="contact-title">{contact.title}</h2>
          <a className="btn btn--wa btn--xl" href={WA_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={26} />
            {contact.button}
          </a>
          <p className="contact-label">{contact.numberLabel}</p>
          <p className="contact-num"><bdi dir="ltr">{PHONE_DISPLAY}</bdi></p>
        </div>
      </div>
    </section>
  )
}
