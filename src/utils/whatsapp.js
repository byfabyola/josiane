import { site } from '../config/site.js'

/** Monta o link do WhatsApp com a mensagem já escrita. */
export function linkWhatsApp(mensagem = site.mensagemPadrao) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

/** Link de telefone para ligação direta. */
export const linkTelefone = `tel:+${site.whatsapp}`
