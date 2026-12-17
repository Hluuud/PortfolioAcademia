// A barra de rolagem própria: um fio que aparece enquanto a página anda.
export function criarScrollbar() {
  const el = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'barra-rolagem' }))
  el.setAttribute('aria-hidden', 'true')
  let antes = scrollY, id = 0
  return {
    quadro(y) {
      if (y === antes) return
      antes = y
      const total = document.documentElement.scrollHeight, h = innerHeight
      const alt = Math.max(40, h * h / total)
      el.style.height = alt + 'px'
      el.style.transform = `translateY(${y / Math.max(1, total - h) * (h - alt)}px)`
      el.classList.add('visivel')
      clearTimeout(id)
      id = setTimeout(() => el.classList.remove('visivel'), 900)
    },
  }
}
