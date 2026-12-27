// Preencha com os dados reais. Campos vazios aparecem como "a indicar".
export const empresa = {
  email: '',            // ex.: endereço oficial
  telefone: '',
  whatsapp: '',         // só dígitos, com indicativo 258
  morada: '',
  mapaEmbed: '',        // URL "Incorporar mapa" do Google Maps
  redes: { Facebook: '', Instagram: '', LinkedIn: '' },
}
export const asset = (f) => `${import.meta.env.BASE_URL}assets/${f}`
export const linkWhatsApp = (t = 'Olá ZUSERV, gostaria de obter informações.') =>
  empresa.whatsapp ? `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(t)}` : ''
