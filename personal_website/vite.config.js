import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

// GitHub Pages only serves files that exist, so opening /projects directly gives a 404.
// Copy index.html to each page's folder, and to 404.html for every other address.
function githubPagesRoutes() {
  let outDir
  return {
    name: 'github-pages-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const index = join(outDir, 'index.html')
      for (const page of ['experiences', 'projects', 'links']) {
        mkdirSync(join(outDir, page), { recursive: true })
        copyFileSync(index, join(outDir, page, 'index.html'))
      }
      copyFileSync(index, join(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/PersonalWebsite/',
  plugins: [react(), tailwindcss(), githubPagesRoutes()],
})
