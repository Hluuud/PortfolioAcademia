// A cena presa: a rolagem só decide o passo; número, nome e textos trocam por tempo (CSS).
export function criarModalidades(lenis, calmo) {
  const secao = document.querySelector('.mod'), palco = secao.querySelector('[data-palco]')
  const pilhas = [...secao.querySelectorAll('.mod__pilha')]
  const botoes = [...secao.querySelectorAll('[data-passo]')]
  const n = pilhas[0].children.length
  let passo = -1
  const faixa = () => ({ topo: secao.getBoundingClientRect().top + scrollY, curso: secao.offsetHeight - palco.offsetHeight })
  botoes.forEach((b) => b.addEventListener('click', () => {
    const alvo = Math.min(n - 1, Math.max(0, passo + Number(b.dataset.passo)))
    const { topo, curso } = faixa(), y = topo + curso * (alvo + .5) / n
    if (lenis) lenis.scrollTo(y, { duration: 1 })
    else scrollTo({ top: y, behavior: calmo.matches ? 'auto' : 'smooth' })
  }))
  return {
    quadro() {
      const r = secao.getBoundingClientRect(), curso = secao.offsetHeight - palco.offsetHeight
      const p = Math.min(.999, Math.max(0, -r.top / Math.max(1, curso))), k = Math.floor(p * n)
      if (k === passo) return
      passo = k
      pilhas.forEach((pl) => [...pl.children].forEach((el, i) => {
        el.classList.toggle('ativo', i === k)
        el.setAttribute('aria-hidden', String(i !== k))
      }))
      botoes[0].disabled = k === 0
      botoes[1].disabled = k === n - 1
    },
  }
}
