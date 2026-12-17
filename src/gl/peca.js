// O desenho da peça: shader de traçado de raios (WebGL2), estúdio só no reflexo, oclusão,
// borda lisa por cobertura e luz de fundo. Desenha só o quadrado em volta da peça.
import { GLSL_FORMAS } from './formas.js'

const VS = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p*2. - 1., 0., 1.); }`

const FS = `#version 300 es
precision highp float;
uniform vec2 uCentro; uniform float uRaio; uniform mat3 uRot;
uniform int uA, uB, uPassos; uniform float uMix, uTempo, uBalanco, uHalo;
uniform vec3 uCor, uLuz, uContra;
out vec4 saida;
${GLSL_FORMAS}
float mapa(vec3 p){
  if (uMix <= 0.) return forma(uA, p);
  float d = mix(forma(uA, p), forma(uB, p), uMix);
  float meio = sin(uMix * 3.14159);
  d = mix(d, length(p) - .72, meio * .5);
  d += uBalanco * meio * sin(p.x*5. + uTempo*3.) * sin(p.y*5. + uTempo*2.3) * sin(p.z*5. + uTempo*2.7);
  return d;
}
float caixa(float x, float a, float b, float m){ return smoothstep(a-m, a+m, x) * (1. - smoothstep(b-m, b+m, x)); }
vec3 estudio(vec3 r){
  vec3 c = vec3(.006);
  c += uLuz * 1.5 * smoothstep(.45, .92, r.y) * (1. - smoothstep(.3, .95, abs(r.x)));
  if (r.z > 0.) { vec2 j = r.xy / r.z; c += uLuz * 2.2 * caixa(j.x, -.75, -.22, .03) * caixa(j.y, .12, .78, .03); }
  float az = atan(r.x, r.z);
  c += uLuz * 1.3 * (caixa(az, 1.2, 1.5, .06) + .7 * caixa(az, -1.6, -1.35, .06)) * caixa(r.y, -.55, .65, .15);
  c += uContra * 2.6 * (caixa(az, 2.25, 2.75, .12) + caixa(az, -2.75, -2.25, .12)) * caixa(r.y, -.6, .8, .2);
  return c;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - uCentro) / uRaio;
  float lq = length(uv);
  float ha = uHalo * exp(-lq*lq*.95) * (1. - smoothstep(1.7, 2.2, lq));
  vec4 fundo = vec4(vec3(ha), ha);
  vec3 ro = vec3(0, 0, 6);
  vec3 rd = normalize(vec3(uv, 0) - ro);
  float b = dot(ro, rd), h = b*b - (dot(ro, ro) - 1.69);
  if (h < 0.) { saida = fundo; return; }
  h = sqrt(h);
  float t = -b - h, fim = -b + h;
  vec3 o = ro * uRot, v = rd * uRot;
  float px = 1. / (uRaio * 6.);
  float melhor = 1e9, tb = t; bool bateu = false;
  for (int i = 0; i < 80; i++) {
    if (i >= uPassos || t > fim) break;
    float d = mapa(o + v*t);
    float k = d / (t * px);
    if (k < melhor) { melhor = k; tb = t; }
    if (d < .0006) { bateu = true; tb = t; break; }
    t += d * (uMix > 0. ? .8 : .95);
  }
  float cob = bateu ? 1. : clamp(1. - melhor, 0., 1.);
  if (cob <= 0.) { saida = fundo; return; }
  vec3 p = o + v*tb;
  vec3 n = vec3(0);
  for (int i = 0; i < 4; i++) {
    vec3 e = .5773 * (2. * vec3(float(((i+3) >> 1) & 1), float((i >> 1) & 1), float(i & 1)) - 1.);
    n += e * mapa(p + e * .0012);
  }
  n = normalize(n);
  float ao = 0.;
  for (int i = 1; i <= 4; i++) { float s = .06 * float(i); ao += (s - mapa(p + n*s)) / float(i); }
  ao = clamp(1. - 1.6 * ao, 0., 1.);
  if (uMix < .5 ? uA < 2 : uB < 2) {
    int id = uMix < .5 ? uA : uB;
    vec3 rv = relevoDe(id, p);
    float f = rv.z * (1. - 2. * min(uMix, 1. - uMix)) * smoothstep(90., 190., uRaio) * smoothstep(.15, .5, -dot(n, v));
    if (f > 0.) {
      vec2 g = rv.xy;
      vec3 eu, ev;
      if (id == 0) { vec2 rr = normalize(p.xy); eu = vec3(-rr.y, rr.x, 0); ev = vec3(rr, 0); }
      else { eu = normalize(vec3(0, p.z, -p.y)); ev = vec3(1, 0, 0); }
      float a1 = cos((g.x + g.y) * 6.2832), a2 = cos((g.x - g.y) * 6.2832);
      n = normalize(n + f * .32 * ((a1 + a2) * eu + (a1 - a2) * ev));
    }
  }
  vec3 wn = uRot * n;
  vec3 r = reflect(rd, wn);
  float fr = .045 + .955 * pow(1. - clamp(dot(-rd, wn), 0., 1.), 5.);
  vec3 c = uCor * (.22 + .5 * max(wn.y, 0.)) * ao + estudio(r) * (fr * 1.6 + .07) * mix(.45, 1., ao);
  c = c / (1. + c * .35);
  c = pow(c, vec3(.4545));
  saida = vec4(c * cob, cob) + fundo * (1. - cob);
}`

// Rotação a partir de ângulos em radianos (x, y, z), em matriz 3x3 coluna-major.
export const quat = {
  euler(x, y, z) {
    const [sx, cx, sy, cy, sz, cz] = [Math.sin(x), Math.cos(x), Math.sin(y), Math.cos(y), Math.sin(z), Math.cos(z)]
    // R = Rz * Ry * Rx
    return new Float32Array([
      cz * cy, sz * cy, -sy,
      cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx,
      cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx,
    ])
  },
}

const cor = (css, padrao) => {
  const m = /^#([\da-f]{6})$/i.exec(css.trim())
  if (!m) return padrao
  const n = parseInt(m[1], 16)
  return [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.pow(c / 255, 2.2))
}

export function criarPeca(canvas) {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' })
  if (!gl) return null
  let prog, u, dpr = 1, escala = 1, halo = 1, perdido = false
  const montar = () => {
    prog = gl.createProgram()
    for (const [tipo, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(tipo)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    gl.useProgram(prog)
    u = {}
    for (const k of ['Centro', 'Raio', 'Rot', 'A', 'B', 'Passos', 'Mix', 'Tempo', 'Balanco', 'Halo', 'Cor', 'Luz', 'Contra'])
      u[k] = gl.getUniformLocation(prog, 'u' + k)
    const css = getComputedStyle(document.documentElement)
    gl.uniform3fv(u.Cor, cor(css.getPropertyValue('--peca'), [0.01, 0.01, 0.01]))
    gl.uniform3fv(u.Luz, cor(css.getPropertyValue('--peca-luz'), [1, 1, 1]))
    gl.uniform3fv(u.Contra, cor(css.getPropertyValue('--peca-contra'), [1, 1, 1]))
    halo = parseFloat(css.getPropertyValue('--peca-halo')) || 0
    gl.uniform1i(u.Passos, matchMedia('(pointer: coarse)').matches ? 64 : 80)
  }
  montar()
  const medir = () => {
    dpr = Math.min(devicePixelRatio || 1, 2) * escala
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
  }
  medir()
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); perdido = true })
  canvas.addEventListener('webglcontextrestored', () => { montar(); perdido = false })
  return {
    medir,
    definirQualidade(q) { if (q !== escala) { escala = q; medir() } },
    limpar() {
      gl.disable(gl.SCISSOR_TEST)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
    },
    // x, y, raio em px de CSS; rot em radianos
    desenhar({ x, y, raio, rot, a, b = a, mix = 0, tempo = 0, balanco = 0.05 }) {
      if (perdido || raio < 2) return
      const R = raio * dpr, cx = x * dpr, cy = canvas.height - y * dpr, m = R * 2.2
      const x0 = Math.max(0, Math.floor(cx - m)), y0 = Math.max(0, Math.floor(cy - m))
      const w = Math.min(canvas.width, Math.ceil(cx + m)) - x0, h = Math.min(canvas.height, Math.ceil(cy + m)) - y0
      if (w <= 0 || h <= 0) return
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.enable(gl.SCISSOR_TEST)
      gl.scissor(x0, y0, w, h)
      gl.uniform2f(u.Centro, cx, cy)
      gl.uniform1f(u.Raio, R)
      gl.uniformMatrix3fv(u.Rot, false, quat.euler(...rot))
      gl.uniform1i(u.A, a); gl.uniform1i(u.B, b)
      gl.uniform1f(u.Mix, mix); gl.uniform1f(u.Tempo, tempo); gl.uniform1f(u.Balanco, balanco)
      gl.uniform1f(u.Halo, halo * 0.075)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}
