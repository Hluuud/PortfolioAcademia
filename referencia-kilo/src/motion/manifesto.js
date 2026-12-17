// As palavras da frase acendem uma a uma conforme a seção atravessa a tela.
export function criarManifesto(calmo) {
  const frase = document.querySelector('.manifesto__frase')
  const vaga = frase.querySelector('.vaga')
  const texto = [...frase.childNodes].filter((no) => no.nodeType === 3).map((no) => no.textContent).join('').trim()
  const palavras = texto.split(/\s+/).map((p) => Object.assign(document.createElement('b'), { textContent: p }))
  frase.replaceChildren(vaga, ...palavras.flatMap((b) => [b, ' ']))
  let acesas = -1
  return {
    quadro() {
      const r = frase.getBoundingClientRect(), h = innerHeight
      const p = calmo.matches ? 1 : Math.min(1, Math.max(0, (h * .88 - r.top) / (r.height + h * .25)))
      const n = Math.round(p * palavras.length)
      if (n === acesas) return
      acesas = n
      palavras.forEach((b, i) => b.classList.toggle('acesa', i < n))
    },
  }
}
