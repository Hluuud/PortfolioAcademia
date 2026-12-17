// As sete formas da peça, como funções de distância em GLSL. Cada uma cabe numa esfera
// de raio 1 e nasce de frente para o eixo z. A ordem de FORMAS é o número em forma().
export const FORMAS = ['anilha', 'halter', 'kettlebell', 'saco', 'bola', 'cadeado', 'cronometro']

export const GLSL_FORMAS = /* glsl */ `
float smin(float a, float b, float k){ float h = clamp(.5 + .5*(b-a)/k, 0., 1.); return mix(b, a, h) - k*h*(1.-h); }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }
float caixa3(vec3 p, vec3 b, float r){ vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
// cilindro de eixo z, raio R, meia-altura h, quina r
float cil(vec3 p, float R, float h, float r){ vec2 q = vec2(length(p.xy) - R, abs(p.z) - h) + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float capsula(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p-a, ba = b-a; float h = clamp(dot(pa,ba)/dot(ba,ba), 0., 1.); return length(pa - ba*h) - r; }
// meio toro de cima, no plano xy
float arco(vec3 p, float R, float r){ if (p.y > 0.) return length(vec2(length(p.xy) - R, p.z)) - r; return length(vec3(abs(p.x) - R, p.y, p.z)) - r; }

float anilha(vec3 p){
  float l = length(p.xy);
  vec2 q = abs(vec2(l - .655, p.z)) - vec2(.315, .2) + .1;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .1;
  float sulco = length(vec2(l - .655, abs(p.z) - .235)) - .06;
  return smax(d, -sulco, .04);
}
float halter(vec3 p){
  vec3 q = vec3(p.y, p.z, abs(p.x));
  float d = cil(q - vec3(0, 0, .6), .47, .105, .06);
  d = smin(d, cil(q - vec3(0, 0, .8), .35, .095, .055), .035);
  return smin(d, capsula(p, vec3(-.6, 0, 0), vec3(.6, 0, 0), .135), .07);
}
float kettlebell(vec3 p){
  float d = smax(length(p - vec3(0, -.25, 0)) - .64, -(p.y + .78), .08);
  return smin(d, arco(p - vec3(0, .43, 0), .355, .125), .13);
}
float saco(vec3 p){
  float d = cil((p - vec3(0, -.2, 0)).xzy, .39, .66, .2);
  d = smax(d, -(length(vec2(length(p.xz) - .41, abs(p.y + .2) - .37)) - .045), .03);
  float alca = min(capsula(p, vec3(-.25, .42, 0), vec3(0, .7, 0), .045), capsula(p, vec3(.25, .42, 0), vec3(0, .7, 0), .045));
  alca = min(alca, length(vec2(length(p.xy - vec2(0, .8)) - .115, p.z)) - .05);
  return smin(d, alca, .06);
}
float bola(vec3 p){
  float d = length(p) - .9;
  float s = min(abs(p.y), min(abs(dot(p, vec3(.866, 0, .5))), abs(dot(p, vec3(.866, 0, -.5)))));
  return smax(d, .026 - s, .035);
}
float cadeado(vec3 p){
  float d = caixa3(p - vec3(0, -.34, 0), vec3(.58, .45, .25), .13);
  float furo = min(length(p.xy - vec2(0, -.25)) - .12, caixa3(vec3(p.xy - vec2(0, -.43), 0), vec3(.055, .17, 1), .03));
  d = smax(d, -max(furo, .15 - abs(p.z)), .03);
  vec3 a = p - vec3(0, .43, 0);
  float h = arco(a, .34, .1);
  if (a.y < 0.) h = min(capsula(p, vec3(-.34, .43, 0), vec3(-.34, 0, 0), .1), capsula(p, vec3(.34, .43, 0), vec3(.34, .31, 0), .1));
  return smin(d, h, .04);
}
float cronometro(vec3 p){
  vec3 c = p - vec3(0, -.12, 0);
  float d = cil(c, .74, .23, .13);
  d = smax(d, -cil(c - vec3(0, 0, .28), .57, .1, .04), .035);
  float pont = min(capsula(c, vec3(0, 0, .2), vec3(0, .4, .2), .045), capsula(c, vec3(0, 0, .2), vec3(.27, -.16, .2), .045));
  d = smin(d, min(pont, length(c - vec3(0, 0, .2)) - .09), .03);
  d = smin(d, capsula(p, vec3(0, .6, 0), vec3(0, .8, 0), .1), .06);
  return smin(d, capsula(p, vec3(.48, .42, 0), vec3(.6, .57, 0), .085), .06);
}
float forma(int i, vec3 p){
  if (i == 0) return anilha(p);
  if (i == 1) return halter(p);
  if (i == 2) return kettlebell(p);
  if (i == 3) return saco(p);
  if (i == 4) return bola(p);
  if (i == 5) return cadeado(p);
  return cronometro(p);
}
// recartilha: devolve (coordenadas da trama, força)
vec3 relevoDe(int i, vec3 p){
  if (i == 0) {
    float l = length(p.xy);
    float f = smoothstep(.43, .5, l) * (1. - smoothstep(.8, .88, l)) * smoothstep(.1, .15, abs(p.z)) * smoothstep(.07, .1, abs(l - .655));
    return vec3(atan(p.y, p.x) * 72. / 6.2832, log(l) * 72. / 6.2832, f);
  }
  if (i == 1) {
    float f = (1. - smoothstep(.34, .42, abs(p.x))) * (1. - smoothstep(.16, .19, length(p.yz)));
    return vec3(atan(p.y, p.z) * 16. / 6.2832, p.x * 19., f);
  }
  return vec3(0);
}
`
