import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SITE_CONFIG } from './src/data/siteConfig.js'
import {
  buildRobotsTxt,
  buildSitemapXml,
  buildStructuredData,
  resolveRouteSeo,
} from './src/utils/seo.js'

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * Keeps built HTML metadata, canonical URL, structured data, robots.txt, and
 * sitemap.xml synchronized with centralized `SITE_CONFIG` during Vite build.
 */
function aquaflowSeoPlugin() {
  return {
    name: 'aquaflow-seo-sync',
    transformIndexHtml(html) {
      const homeSeo = resolveRouteSeo('/', SITE_CONFIG)
      const jsonLd = JSON.stringify(buildStructuredData(SITE_CONFIG))

      let nextHtml = html.replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${escapeHtmlAttr(homeSeo.title)}</title>`,
      )

      nextHtml = nextHtml.replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        homeSeo.canonicalUrl
          ? `<link rel="canonical" href="${escapeHtmlAttr(homeSeo.canonicalUrl)}" />`
          : '',
      )

      const replacements = [
        ['name="description"', homeSeo.description],
        ['name="robots"', homeSeo.robots],
        ['property="og:site_name"', homeSeo.ogSiteName],
        ['property="og:title"', homeSeo.title],
        ['property="og:description"', homeSeo.description],
        ['property="og:url"', homeSeo.ogUrl || ''],
        ['property="og:image"', homeSeo.ogImage],
        ['property="og:image:alt"', homeSeo.ogImageAlt],
        ['property="og:locale"', homeSeo.ogLocale],
        ['name="twitter:card"', homeSeo.twitterCard],
        ['name="twitter:title"', homeSeo.title],
        ['name="twitter:description"', homeSeo.description],
        ['name="twitter:image"', homeSeo.ogImage],
        ['name="twitter:image:alt"', homeSeo.ogImageAlt],
      ]

      for (const [selector, content] of replacements) {
        const pattern = new RegExp(`<meta\\s+${selector}\\s+content="[^"]*"\\s*\\/?>`, 'i')
        nextHtml = nextHtml.replace(
          pattern,
          content ? `<meta ${selector} content="${escapeHtmlAttr(content)}" />` : '',
        )
      }

      nextHtml = nextHtml.replace(
        /<script id="aquaflow-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script id="aquaflow-structured-data" type="application/ld+json">${jsonLd}</script>`,
      )

      return nextHtml
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: buildRobotsTxt(SITE_CONFIG),
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemapXml(SITE_CONFIG),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), aquaflowSeoPlugin()],
  build: {
    chunkSizeWarningLimit: 1050,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-vendor'
          }
          if (id.includes('framer-motion')) {
            return 'motion-vendor'
          }
          if (id.includes('gsap')) {
            return 'gsap-vendor'
          }
          if (
            id.includes('react-router') ||
            id.includes('\\react\\') ||
            id.includes('/react/') ||
            id.includes('react-dom')
          ) {
            return 'react-vendor'
          }
          return undefined
        },
      },
    },
  },
})
