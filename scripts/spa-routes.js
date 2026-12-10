// GitHub Pages only serves files that exist. So that clean links like
// /aastha-garden-a20/floor-plans open directly, copy index.html to
// floor-plans.html, bedrooms.html, … after every build (GitHub Pages serves
// /floor-plans from floor-plans.html), plus 404.html as a fallback.
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default function spaRoutes() {
  let outDir
  return {
    name: 'spa-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const data = readFileSync(resolve('src/data/houseImages.js'), 'utf8')
      const sectionIds = [...data.matchAll(/^\s*id: '([a-z0-9-]+)'/gm)].map((m) => m[1])
      const routes = ['info', ...sectionIds]
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      for (const route of [...routes, '404']) writeFileSync(resolve(outDir, `${route}.html`), html)
      console.log(`spa-routes: wrote ${routes.map((r) => r + '.html').join(', ')}, 404.html`)
    },
  }
}
