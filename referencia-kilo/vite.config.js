import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Troca cada <!-- @secao nome --> do index.html por src/sections/nome.html (dev e build).
const secoes = () => ({
  name: 'secoes',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/<!--\s*@secao\s+([\w-]+)\s*-->/g, (_, nome) =>
        readFileSync(resolve(import.meta.dirname, `src/sections/${nome}.html`), 'utf8'),
      ),
  },
  handleHotUpdate({ file, server }) {
    if (file.replaceAll('\\', '/').includes('/src/sections/') && file.endsWith('.html')) {
      server.ws.send({ type: 'full-reload' })
      return []
    }
  },
})

export default defineConfig({ base: './', plugins: [secoes()] })
