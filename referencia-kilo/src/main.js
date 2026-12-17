// Liga tudo e roda o único laço de quadros.
import { criarPeca } from './gl/peca.js'
import { criarPercurso } from './motion/percurso.js'
import { criarModalidades } from './motion/modalidades.js'
import { criarManifesto } from './motion/manifesto.js'
import { ligarMarcos } from './motion/marcos.js'
import { ligarHorarios } from './motion/horarios.js'
import { ligarDuvidas } from './motion/duvidas.js'
import { ligarContato } from './motion/contato.js'
import { criarRolagem } from './motion/smooth.js'
import { ligarRolando } from './motion/rolando.js'
import { criarScrollbar } from './motion/scrollbar.js'
import { criarBarra } from './motion/barra.js'
import { ligarAncoras } from './motion/ancoras.js'

clearTimeout(window.__trava)
const html = document.documentElement
html.classList.add('js')
const calmo = matchMedia('(prefers-reduced-motion: reduce)')

let peca = null
try { peca = criarPeca(document.querySelector('canvas.peca')) } catch (e) { peca = null }
if (!peca) html.classList.add('sem-peca')

ligarHorarios()
ligarDuvidas()
ligarContato()
ligarRolando()
const lenis = criarRolagem(calmo.matches)
ligarAncoras(lenis, calmo)
const modalidades = criarModalidades(lenis, calmo)
const manifesto = criarManifesto(calmo)
const percurso = peca && criarPercurso(peca, calmo)
const barra = criarBarra()
const scrollbar = criarScrollbar()

const fontes = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))])
fontes.then(() => { ligarMarcos(); percurso?.abrir() })

const laco = (agora) => {
  lenis?.raf(agora)
  const y = scrollY
  manifesto.quadro()
  modalidades.quadro()
  percurso?.quadro(agora, y)
  barra.quadro(y)
  scrollbar.quadro(y)
  requestAnimationFrame(laco)
}
requestAnimationFrame(laco)
