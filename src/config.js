// O WhatsApp que recebe o pedido (só números, com 55 e o DDD; vazio não manda nada)
// e a grade de aulas de cada dia: [hora, aula, professor e sala, duração].
export const whatsapp = '5519990177522'

const vazio = [['--:--', '[preencher: aula]', '[preencher: professor e sala]', '—']]
export const grade = {
  Seg: vazio, Ter: vazio, Qua: vazio, Qui: vazio, Sex: vazio, Sáb: vazio, Dom: vazio,
}
