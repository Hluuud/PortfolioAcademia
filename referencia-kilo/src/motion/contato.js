// O pedido: máscara do telefone, erros embaixo do campo e a mensagem do WhatsApp.
import { whatsapp } from '../config.js'

const mascara = (v) => {
  let n = v.replace(/\D/g, '')
  if (n.length > 11 && n.startsWith('55')) n = n.slice(2)
  n = n.slice(0, 11)
  if (n.length < 3) return n
  const corte = n.length > 10 ? 7 : 6
  return `(${n.slice(0, 2)}) ${n.slice(2, corte)}` + (n.length > corte ? '-' + n.slice(corte) : '')
}

export function ligarContato() {
  const form = document.querySelector('.pedido'), ok = form.querySelector('.pedido__ok')
  const { nome, whatsapp: tel } = form.elements
  const erro = (campo, msg) => {
    campo.setAttribute('aria-invalid', String(!!msg))
    form.querySelector('#erro-' + campo.name).textContent = msg
    return !msg
  }
  tel.addEventListener('input', () => { tel.value = mascara(tel.value); erro(tel, '') })
  nome.addEventListener('input', () => erro(nome, ''))
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    ok.textContent = ''
    const a = erro(nome, nome.value.trim().length < 2 ? 'Escreva o seu nome.' : '')
    const b = erro(tel, tel.value.replace(/\D/g, '').length < 10 ? 'Escreva o WhatsApp com DDD.' : '')
    if (!a || !b) return (a ? tel : nome).focus()
    if (whatsapp) {
      const msg = `Oi! Sou ${nome.value.trim()} e quero agendar uma aula experimental.\nModalidade: ${form.elements.modalidade.value}\nPeríodo: ${form.elements.periodo.value}\nMeu WhatsApp: ${tel.value}`
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
      ok.textContent = 'Pedido anotado. É só enviar a mensagem na conversa do WhatsApp que abriu.'
    } else ok.textContent = 'Pedido anotado.'
  })
}
