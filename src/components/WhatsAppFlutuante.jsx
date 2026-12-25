import { site } from '../config/site.js'
import { linkWhatsApp } from '../utils/whatsapp.js'
import { WhatsApp } from './Icones.jsx'
import './WhatsAppFlutuante.css'

/** Botão fixo do WhatsApp, visível em todas as seções. */
export default function WhatsAppFlutuante() {
  return (
    <a
      className="whats-flutuante"
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp (abre em nova aba)"
    >
      <WhatsApp />
      <span className="whats-rotulo" aria-hidden="true">
        Fale com a {site.costureira.nome || 'costureira'}
      </span>
    </a>
  )
}
