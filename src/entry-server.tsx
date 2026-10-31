import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { seo, seoFor, SITE_URL } from './data/site'

export { SITE_URL }
export const routes = Object.keys(seo)

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headFor(url: string) {
  const { title, description, noindex } = seoFor(url)
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  const canonical = SITE_URL + (url === '/' ? '/' : url)
  const preload =
    url === '/'
      ? `<link rel="preload" as="image" fetchpriority="high" imagesrcset="/images/surgeryroom2-480.webp 480w, /images/surgeryroom2-800.webp 800w, /images/surgeryroom2-1200.webp 1200w, /images/surgeryroom2-1280.webp 1280w" imagesizes="(min-width: 1024px) 50vw, 100vw" />\n    `
      : ''
  return `${preload}<title>${t}</title>
    <meta name="description" content="${d}" />
    <meta name="robots" content="${noindex ? 'noindex' : 'index, follow'}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Dental Syndicate" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_URL}/images/og.jpg" />
    <meta name="twitter:card" content="summary_large_image" />`
}
