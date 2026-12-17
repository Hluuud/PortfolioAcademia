// Textos e títulos entram uma vez só, por tempo, quando chegam à tela.
export function ligarMarcos() {
  const io = new IntersectionObserver((itens) => {
    for (const e of itens) if (e.isIntersecting || e.boundingClientRect.top < 0) {
      e.target.classList.add('entrou')
      io.unobserve(e.target)
    }
  }, { rootMargin: '0px 0px -6% 0px' })
  // .sobe está deslocado por trás da máscara: quem se observa é o título inteiro
  document.querySelectorAll('.marco, .titulo, .hero__titulo').forEach((el) => (el.closest('.hero') ? el.classList.add('entrou') : io.observe(el)))
}
