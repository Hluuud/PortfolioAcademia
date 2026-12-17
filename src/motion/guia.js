// Teto de velocidade da roda: o alvo nunca fica mais de ~1 tela à frente da página (~2 telas/s).
export function guiar(lenis, dados) {
  if (!lenis || dados.event.type.startsWith('touch') || dados.event.ctrlKey) return true
  const folga = innerHeight * .75
  const frente = lenis.targetScroll - lenis.animatedScroll
  dados.deltaY = Math.min(folga - frente, Math.max(-folga - frente, dados.deltaY))
  return true
}
