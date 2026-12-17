// As abas da grade: abre no dia de hoje; clique, toque e setas trocam o dia.
import { grade } from '../config.js'

export function ligarHorarios() {
  const abas = document.querySelector('.abas'), painel = document.querySelector('.aulas')
  const dias = Object.keys(grade)
  const botoes = dias.map((d, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: d, id: 'dia-' + i })
    b.setAttribute('role', 'tab')
    b.setAttribute('aria-controls', 'aulas')
    b.addEventListener('click', () => abrir(i))
    return b
  })
  abas.append(...botoes)
  let atual = -1
  function abrir(i) {
    if (i === atual) return
    atual = i
    botoes.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1 })
    painel.setAttribute('aria-labelledby', 'dia-' + i)
    painel.replaceChildren(...grade[dias[i]].map(([hora, aula, quem, dur], n) => {
      const linha = document.createElement('div')
      linha.className = 'aula'
      linha.style.animationDelay = n * 60 + 'ms'
      const meio = document.createElement('div')
      meio.append(Object.assign(document.createElement('b'), { textContent: aula }), Object.assign(document.createElement('small'), { textContent: quem }))
      linha.append(Object.assign(document.createElement('time'), { textContent: hora }), meio, Object.assign(document.createElement('em'), { textContent: dur }))
      return linha
    }))
  }
  abas.addEventListener('keydown', (e) => {
    const n = dias.length
    const alvo = { ArrowRight: (atual + 1) % n, ArrowLeft: (atual + n - 1) % n, Home: 0, End: n - 1 }[e.key]
    if (alvo === undefined) return
    e.preventDefault()
    abrir(alvo)
    botoes[alvo].focus()
  })
  abrir((new Date().getDay() + 6) % 7)
}
