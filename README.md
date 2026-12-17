<div align="center">

# KILO

**Landing page de uma academia fictícia de musculação, cross e lutas.**

Uma única peça de borracha preta e brilhante, desenhada ao vivo por um shader próprio,
é o "O" do título, acompanha a página inteira, toma a forma do equipamento de cada seção
e pousa no "O" do nome no rodapé.

![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![WebGL2](https://img.shields.io/badge/WebGL2-shader%20próprio-990000)
![Lenis](https://img.shields.io/badge/Lenis-scroll%20suave-111111)
![3D libs](https://img.shields.io/badge/bibliotecas%20de%203D-0-d7ff3d?labelColor=070707)

</div>

---

## O que é

Projeto de portfólio com a régua de site de premiação: a peça 3D e o jeito como ela se mexe são o produto.

- **Sem Three.js, sem `.glb`, sem imagem.** Cada forma é uma função de distância (SDF) em GLSL, traçada por raios num fragment shader.
- **Trocar de forma é misturar distâncias.** A peça assume sete formas de equipamento (halter, kettlebell, saco e outras), sem corte.
- **Posição pela rolagem, forma por tempo.** Onde a peça está é uma conta sobre a rolagem; forma, pose, volta e inclinação pelo mouse correm por tempo, com mola.
- **Uma seção por arquivo**, um CSS por seção, módulos pequenos e comentados.

## Seções

`barra` · `hero` · `manifesto` · `modalidades` (cena presa) · `estrutura` · `planos` · `horários` · `depoimentos` · `dúvidas` · `contato` · `rodapé`

## Stack

| Peça | Uso |
|---|---|
| [Vite](https://vite.dev) | dev server e build, com um plugin próprio que monta as seções |
| [Lenis](https://lenis.darkroom.engineering) | rolagem suave (só roda e trackpad; toque é nativo) |
| WebGL2 + GLSL | a peça, sem biblioteca |
| Big Shoulders Stencil + Geist | tipografia (`@fontsource-variable`) |

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera dist/
npm run preview   # serve o build
```

Páginas e parâmetros úteis:

| URL | O que mostra |
|---|---|
| `/?tema=mono` · `osso` · `brasa` · `cobalto` | outras paletas |
| `/laboratorio.html` | todas as formas lado a lado |
| `/laboratorio.html?forma=2` | uma forma, grande |
| `/laboratorio.html?mix=0,2,0.5` | a troca entre duas formas, parada no meio |
| `/laboratorio.html?gx=20&gy=-30` | giro fixo |
| `/laboratorio.html?fundo=f01810` | outro fundo |

## Estrutura

```
index.html              <head>, ordem das seções e o <canvas class="peca">
laboratorio.html        página de trabalho das formas (fora do build)
vite.config.js          plugin que troca <!-- @secao nome --> por src/sections/nome.html
public/                 marca e fotos
src/
├─ main.js              liga tudo; único laço de quadros
├─ config.js            WhatsApp e grade de aulas
├─ gl/
│  ├─ formas.js         as formas como funções de distância em GLSL
│  ├─ peca.js           shader, canvas e rotações
│  └─ poses.js          ângulo de descanso de cada forma
├─ motion/              percurso da peça, cena presa, marcos, abas, sanfona, formulário, scroll
├─ sections/            um .html e um .css por seção
└─ styles/              site.css (entrada), tokens, base, botões, fontes
```

### As vagas

Cada seção tem um `<span class="vaga" data-vaga="..." data-forma="...">`: o lugar onde a peça pousa e a forma que toma ali. Tamanho e posição vêm do CSS da vaga.

```html
<span class="vaga vaga--mod" data-vaga="mod"
      data-formas="halter kettlebell saco" data-preso></span>
```

## Design system

Cores em papéis (`src/styles/tokens.css`): `--fundo`, `--tinta`, `--apoio`, `--fio`, `--acento` (`#d7ff3d`) e as da peça (`--peca`, `--peca-luz`, `--peca-contra`, `--peca-halo`). Cada tema troca esses papéis.

Escala com `--su` nas seções e `--u`/`vw` nas cenas gigantes.

## Princípios de movimento

- Textos entram uma vez, por tempo, quando chegam à tela; nunca escorregam com a rolagem.
- A abertura não trava nada; a rolagem funciona desde o primeiro instante.
- Giro calmo: a única volta inteira é a de cada troca de forma.
- `prefers-reduced-motion` respeitado: sem Lenis, abertura, volta ou balanço.
- Desempenho: só o quadrado em volta da peça é desenhado, DPR até 2, e a qualidade cai sozinha se o aparelho não acompanha.

## Celular

Nunca rola para o lado. Canvas em `100lvh`, hover só com mouse, alvos de toque de 40 px ou mais, campos com 16 px ou mais. Conferido em 390×844, 393×659 e 375×553.

## Criar uma forma nova

1. Em `src/gl/formas.js`, escreva `float nome(vec3 p)` devolvendo a distância até a superfície, usando `caixa3`, `cil`, `capsula`, `arco`, `smin` e `smax`. Tem de caber numa esfera de raio 1.
2. Ligue em `forma()`, adicione o nome em `FORMAS` e uma pose em `poses.js`.
3. Confira em `laboratorio.html?forma=N`.
4. Use o nome no `data-forma` da vaga.

## O que ainda é demo

Nome e marca, frase do hero, manifesto, modalidades, fotos, números, planos e preços, grade de aulas, depoimentos, dúvidas, WhatsApp, endereço e redes. Dados que não são da pessoa ficam como `[preencher]`.

## Pastas de referência

`referencia-kilo/`, `iron-and-fire/` e `iron-and-fire-nike/` guardam projetos de estudo; `DESIGN.md` e `design-tokens.css` registram a análise de design usada como inspiração.
