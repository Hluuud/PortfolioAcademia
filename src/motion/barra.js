// A barra do topo: ganha fundo fora do hero e sublinha o link da seção atual.
export function criarBarra() {
  const barra = document.querySelector('.barra')
  const links = [...barra.querySelectorAll('.barra__nav a')].map((a) => [a, document.querySelector(a.hash)])
  let antes = -1
  return {
    quadro(y) {
      if (y === antes) return
      antes = y
      barra.classList.toggle('fora', y > innerHeight * .35)
      let atual = null
      for (const [a, s] of links) if (s && s.getBoundingClientRect().top < innerHeight * .45) atual = a
      for (const [a] of links) a.classList.toggle('atual', a === atual)
    },
  }
}
