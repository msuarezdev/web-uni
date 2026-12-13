/**
 * Arma un link de WhatsApp (wa.me) con un mensaje prearmado opcional.
 * @param numero Número en formato internacional, solo dígitos (ej.: 5492964000000).
 */
export function buildWhatsappLink(numero: string, mensaje?: string): string {
  const base = `https://wa.me/${numero.replace(/\D/g, '')}`
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}
