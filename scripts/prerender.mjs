// Writes a static HTML file per route so crawlers and first paint get real content.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const { render, headFor, routes, SITE_URL } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = fs.readFileSync('dist/index.html', 'utf8')
const page = (url) =>
  template.replace('<!--app-head-->', headFor(url)).replace('<!--app-html-->', render(url))

for (const url of routes) {
  const file = url === '/' ? 'dist/index.html' : `dist${url}/index.html`
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(url))
}
fs.writeFileSync('dist/404.html', page('/404'))
// Client-only shell for the admin page
fs.writeFileSync('dist/shell.html', template.replace('<!--app-head-->', headFor('/admin/appointments')).replace('<!--app-html-->', ''))

const urls = routes.map((u) => `  <url><loc>${SITE_URL}${u === '/' ? '/' : u}</loc></url>`).join('\n')
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length} routes`)
