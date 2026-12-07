import store from '../config/store'

function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${store.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Hubungi CAU Fishing melalui WhatsApp"
    >
      WhatsApp
    </a>
  )
}

export default WhatsAppFloat
