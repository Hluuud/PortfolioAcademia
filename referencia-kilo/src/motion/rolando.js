// Marca o <html> enquanto a página rola, para o hover descansar.
export function ligarRolando() {
  let id = 0
  addEventListener('scroll', () => {
    document.documentElement.classList.add('rolando')
    clearTimeout(id)
    id = setTimeout(() => document.documentElement.classList.remove('rolando'), 160)
  }, { passive: true })
}
