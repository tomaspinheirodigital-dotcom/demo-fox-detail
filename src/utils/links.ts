/**
 * Constrói um link oficial do WhatsApp (`wa.me`) com mensagem pré-preenchida em PT-PT.
 */
export function buildWhatsappUrl(numero: string, mensagem: string): string {
  const apenasDigitos = numero.replace(/\D/g, '');
  const textoCodificado = encodeURIComponent(mensagem.trim());
  return `https://wa.me/${apenasDigitos}?text=${textoCodificado}`;
}
