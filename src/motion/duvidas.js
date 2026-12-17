// A sanfona das dúvidas: <details> com a altura animada.
export function ligarDuvidas() {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)')
  document.querySelectorAll('.duvida').forEach((d) => {
    const corpo = d.querySelector('div')
    let anim = null
    d.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault()
      const abrir = !d.classList.contains('aberta')
      const de = d.open ? corpo.getBoundingClientRect().height : 0
      anim?.cancel()
      d.open = true
      d.classList.toggle('aberta', abrir)
      anim = corpo.animate({ height: [de + 'px', (abrir ? corpo.scrollHeight : 0) + 'px'] },
        { duration: calmo.matches ? 0 : 420, easing: 'cubic-bezier(.19,1,.22,1)' })
      anim.onfinish = () => { d.open = abrir; anim = null }
    })
  })
}
