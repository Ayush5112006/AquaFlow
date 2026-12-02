import { SITE_CONFIG } from '../data/siteConfig.js'

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Normalizes a configured site base URL (e.g. 'https://example.com/') -> 'https://example.com'.
 * Returns empty string if unset or invalid protocol.
 */
export function normalizeSiteUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim().replace(/\/+$/, '')
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return ''
    }
    return parsed.toString().replace(/\/+$/, '')
  } catch {
    return ''
  }
}

/**
 * Normalizes an internal route path ('/products/' -> '/products', '' -> '/').
 */
export function normalizePathname(pathname = '/') {
  const raw = String(pathname || '/').split('?')[0].split('#')[0].trim()
  if (!raw || raw === '/') return '/'
  const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`
  return withLeadingSlash.replace(/\/+$/, '') || '/'
}

/**
 * Computes full canonical URL for a route from `SITE_CONFIG.seo.siteUrl`.
 */
export function resolveCanonicalUrl(pathname = '/', config = SITE_CONFIG) {
  const baseUrl = normalizeSiteUrl(config?.seo?.siteUrl)
  if (!baseUrl) return ''
  const routeKey = normalizePathname(pathname)
  const routeEntry = config?.seo?.routes?.[routeKey]
  const canonicalPath = normalizePathname(routeEntry?.canonicalPath || routeKey)
  return canonicalPath === '/' ? `${baseUrl}/` : `${baseUrl}${canonicalPath}`
}

/**
 * Resolves a public asset path (`/og-image.jpg`) to an absolute URL if `siteUrl` is configured.
 */
export function resolveAbsoluteAssetUrl(assetPath, config = SITE_CONFIG) {
  const cleanAsset = String(assetPath || '').trim()
  if (!cleanAsset) return ''
  if (/^https?:\/\//i.test(cleanAsset)) return cleanAsset
  const baseUrl = normalizeSiteUrl(config?.seo?.siteUrl)
  const withSlash = cleanAsset.startsWith('/') ? cleanAsset : `/${cleanAsset}`
  return baseUrl ? `${baseUrl}${withSlash}` : withSlash
}

/**
 * Resolves complete route-specific SEO, Open Graph, and Twitter Card metadata.
 */
export function resolveRouteSeo(pathname = '/', config = SITE_CONFIG) {
  const seo = config?.seo || {}
  const normalizedPath = normalizePathname(pathname)
  const routeConfig = seo.routes?.[normalizedPath]
  const isNotFound = !routeConfig

  const brandName = config?.brandName || 'AquaFlow'
  const applyBrand = (text) =>
    brandName && brandName !== 'AquaFlow'
      ? String(text || '').replace(/AquaFlow/g, brandName)
      : String(text || '')

  const rawTitle = isNotFound
    ? seo.notFound?.title || `Page Not Found | ${brandName}`
    : routeConfig?.title || seo.defaultTitle || brandName
  const rawDescription = isNotFound
    ? seo.notFound?.description || seo.defaultDescription || config?.companyDescription || ''
    : routeConfig?.description || seo.defaultDescription || config?.companyDescription || ''

  const title = applyBrand(rawTitle)
  const description = applyBrand(rawDescription)

  const canonicalUrl = isNotFound ? '' : resolveCanonicalUrl(normalizedPath, config)
  const ogImage = resolveAbsoluteAssetUrl(seo.ogImagePath || '/og-image.jpg', config)

  return {
    title,
    description,
    canonicalUrl,
    ogUrl: canonicalUrl,
    ogType: 'website',
    ogSiteName: brandName,
    ogImage,
    ogImageAlt: applyBrand(seo.ogImageAlt || `${brandName} packaged drinking water showcase`),
    ogLocale: seo.locale || 'en_US',
    twitterCard: seo.twitterCard || 'summary_large_image',
    robots: isNotFound ? 'noindex, nofollow' : 'index, follow',
    isNotFound,
  }
}

/**
 * Builds frontend JSON-LD structured data strictly from confirmed/editable config
 * without inventing addresses, phone numbers, locations, or certifications.
 */
export function buildStructuredData(config = SITE_CONFIG) {
  const baseUrl = normalizeSiteUrl(config?.seo?.siteUrl)
  const brandName = config?.brandName || 'AquaFlow'
  const description = config?.companyDescription || config?.seo?.defaultDescription || ''
  const ogImage = resolveAbsoluteAssetUrl(config?.seo?.ogImagePath || '/og-image.jpg', config)

  // Only include social URLs that look like real profile links rather than bare platform roots
  const sameAs = (config?.socialLinks || [])
    .filter((item) => item.enabled !== false && typeof item.href === 'string')
    .map((item) => item.href.trim())
    .filter((href) => {
      try {
        const u = new URL(href)
        return u.pathname && u.pathname !== '/'
      } catch {
        return false
      }
    })

  const organization = {
    '@type': 'Organization',
    name: brandName,
    description,
    ...(baseUrl ? { url: `${baseUrl}/` } : {}),
    ...(ogImage ? { logo: resolveAbsoluteAssetUrl('/favicon.svg', config) } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  const website = {
    '@type': 'WebSite',
    name: brandName,
    description,
    ...(baseUrl ? { url: `${baseUrl}/` } : {}),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website],
  }
}

/**
 * Generates robots.txt referencing sitemap.xml on configured `siteUrl`.
 */
export function buildRobotsTxt(config = SITE_CONFIG) {
  const baseUrl = normalizeSiteUrl(config?.seo?.siteUrl)
  const lines = ['User-agent: *', 'Allow: /']
  if (baseUrl) {
    lines.push('', `# Configured from src/data/siteConfig.js`, `Sitemap: ${baseUrl}/sitemap.xml`)
  }
  return `${lines.join('\n')}\n`
}

/**
 * Generates sitemap.xml entries for all public routes defined in `SITE_CONFIG.seo.routes`.
 */
export function buildSitemapXml(config = SITE_CONFIG, lastmod = '2026-12-02') {
  const baseUrl = normalizeSiteUrl(config?.seo?.siteUrl) || 'https://example.com'
  const routes = Object.entries(config?.seo?.routes || {})

  const urlNodes = routes
    .map(([routePath, meta]) => {
      const normalized = normalizePathname(meta?.canonicalPath || routePath)
      const loc = normalized === '/' ? `${baseUrl}/` : `${baseUrl}${normalized}`
      const changefreq = meta?.changefreq || 'weekly'
      const priority = meta?.priority || '0.8'
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        `    <changefreq>${escapeXml(changefreq)}</changefreq>`,
        `    <priority>${escapeXml(priority)}</priority>`,
        '  </url>',
      ].join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n')
}
