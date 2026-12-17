// Links de âncora: pelo Lenis no computador, rolagem nativa no toque.
export function ligarAncoras(lenis, calmo) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
    const alvo = document.querySelector(a.hash)
    if (!alvo) return
    e.preventDefault()
    if (lenis) lenis.scrollTo(alvo, { duration: 1.4 })
    else alvo.scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth' })
    history.replaceState(null, '', a.hash)
    alvo.setAttribute('tabindex', '-1')
    alvo.focus({ preventScroll: true })
  })
}
