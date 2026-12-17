// Leva a peça de vaga em vaga. A posição é uma conta sobre a rolagem; a forma, a pose,
// a volta, a inclinação pelo mouse e a entrada rolando correm por tempo.
import { FORMAS } from '../gl/formas.js'
import { POSES } from '../gl/poses.js'

const TROCA_VOO = 1.5
const TROCA_PRESA = 1.2
const ENTRADA = 1.5
const G = Math.PI / 180
const suave = (t) => t * t * (3 - 2 * t)
const lim = (t) => Math.min(1, Math.max(0, t))

export function criarPercurso(peca, calmo) {
  let vagas = [], largura = innerWidth, telaH = innerHeight, max = 1
  let de = 0, para = 0, t = 1, dur = TROCA_VOO, poseDe = null, poseAlvo = null
  let antes = 0, inicio = null, yAntes = scrollY, qualidade = 1, media = 16, desde = 0
  const mola = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }
  let tombo = 0

  const medir = () => {
    if (innerWidth !== largura) { largura = innerWidth; telaH = innerHeight }
    max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
    peca.medir()
    vagas = [...document.querySelectorAll('[data-vaga]')].filter((el) => el.offsetWidth > 0).map((el) => {
      const formas = (el.dataset.formas || el.dataset.forma).split(' ').map((n) => FORMAS.indexOf(n))
      let a, b
      if ('preso' in el.dataset) {
        const s = el.closest('[data-palco]').parentElement
        a = s.getBoundingClientRect().top + scrollY
        b = a + s.offsetHeight - el.closest('[data-palco]').offsetHeight
      } else {
        const r = el.getBoundingClientRect()
        a = b = r.top + scrollY + r.height / 2 - telaH * (largura <= 760 ? .25 : .5)
      }
      return {
        el, formas, a: Math.min(max, Math.max(0, a)), b: Math.min(max, Math.max(0, b)),
        voo: (el.dataset.voo || (largura <= 760 ? '.6 1' : '.16 .84')).split(' ').map(Number),
        pose: el.dataset.pose?.split(' ').map(Number), preso: 'preso' in el.dataset,
      }
    })
    if (vagas.length) { vagas[0].a = vagas[0].b = 0; vagas.at(-1).a = vagas.at(-1).b = max }
  }
  new ResizeObserver(medir).observe(document.body)
  addEventListener('resize', medir)
  medir()

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || calmo.matches) return
    mola.tx = (e.clientY / innerHeight - .5) * .5
    mola.ty = (e.clientX / innerWidth - .5) * .7
  }, { passive: true })

  const poseDa = (v, f) => (v.pose && !v.preso ? v.pose : POSES[f]).map((g) => g * G)
  const caixa = (v) => {
    const r = v.el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: Math.min(r.width, r.height) / 2 }
  }

  return {
    abrir() { medir(); inicio = performance.now() },
    quadro(agora, y) {
      const dt = Math.min(.05, (agora - antes) / 1000 || .016)
      if (antes && !document.hidden) media += (Math.min(100, agora - antes) - media) * .05
      antes = agora
      if (media > 24 && qualidade > .5 && agora - desde > 1500) { qualidade -= .15; desde = agora; peca.definirQualidade(qualidade) }
      peca.limpar()
      if (inicio === null || !vagas.length) return

      let i = 0
      while (i < vagas.length - 1 && y > vagas[i + 1].a) i++
      const v = vagas[i], w = vagas[i + 1]
      let c = caixa(v), dona = v, k = 0
      if (w && y > v.b && w.a > v.b) {
        const p = (y - v.b) / (w.a - v.b)
        k = suave(lim((p - v.voo[0]) / (v.voo[1] - v.voo[0])))
        const d = caixa(w)
        c = { x: c.x + (d.x - c.x) * k, y: c.y + (d.y - c.y) * k, r: c.r + (d.r - c.r) * k }
        if (k > .5) dona = w
      }
      let forma
      if (dona.preso) {
        const p = lim((y - dona.a) / Math.max(1, dona.b - dona.a))
        forma = dona.formas[Math.min(dona.formas.length - 1, Math.floor(p * dona.formas.length))]
      } else forma = dona.formas[0]

      if (!poseAlvo) { de = para = forma; poseDe = poseAlvo = poseDa(dona, forma) }
      if (t >= 1 && forma !== para) {
        de = para; para = forma; t = 0
        dur = dona.preso && k === 0 ? TROCA_PRESA : TROCA_VOO
        poseDe = poseAlvo; poseAlvo = poseDa(dona, forma)
      }
      if (t < 1) t = Math.min(1, t + dt / dur)
      if (t >= 1) de = para
      const s = suave(t)
      const rot = poseDe.map((a, j) => a + (poseAlvo[j] - a) * s)
      if (!calmo.matches) {
        if (t < 1) rot[1] += Math.PI * 2 * (1 - (1 - t) ** 3)
        for (const e of ['x', 'y']) {
          mola['v' + e] += ((mola['t' + e] - mola[e]) * 60 - mola['v' + e] * 8) * dt
          mola[e] += mola['v' + e] * dt
        }
        const vel = (y - yAntes) / Math.max(dt, .001)
        tombo += (Math.max(-.45, Math.min(.45, vel * .00012)) - tombo) * Math.min(1, dt * 6)
        rot[0] += mola.x + tombo + Math.sin(agora * .0007) * .06
        rot[1] += mola.y + Math.sin(agora * .0005) * .12
      }
      yAntes = y

      let { x } = c
      if (!calmo.matches && i === 0) {
        const e = 1 - (1 - lim((agora - inicio) / 1000 / ENTRADA)) ** 4
        const dx = (innerWidth + c.r * 1.4 - c.x) * (1 - e) * (1 - k)
        x += dx
        rot[2] += dx / c.r
      }
      peca.desenhar({ x, y: c.y, raio: c.r, rot, a: de, b: para, mix: t < 1 ? s : 0, tempo: agora / 1000, balanco: calmo.matches ? 0 : .05 })
    },
  }
}
