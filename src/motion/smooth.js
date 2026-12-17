// O Lenis, só para roda e trackpad. No toque a rolagem é a do aparelho.
import Lenis from 'lenis'
import { guiar } from './guia.js'

export function criarRolagem(calmo) {
  if (calmo || matchMedia('(pointer: coarse)').matches) return null
  let lenis = null
  lenis = new Lenis({ lerp: .11, syncTouch: false, virtualScroll: (d) => guiar(lenis, d) })
  return lenis
}
