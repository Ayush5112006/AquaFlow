import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_CONFIG } from '../../data/siteConfig'
import { buildStructuredData, resolveRouteSeo } from '../../utils/seo'

function upsertMetaTag(attributeName, attributeValue, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    if (link) link.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * Syncs per-route document title, meta description, canonical link, Open Graph,
 * Twitter Card metadata, and schema.org JSON-LD from centralized `SITE_CONFIG`.
 */
export function SeoHead({ config = SITE_CONFIG }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = resolveRouteSeo(pathname, config)
    document.title = meta.title

    upsertMetaTag('name', 'description', meta.description)
    upsertMetaTag('name', 'robots', meta.robots)
    upsertCanonicalLink(meta.canonicalUrl)

    // Open Graph metadata
    upsertMetaTag('property', 'og:type', meta.ogType)
    upsertMetaTag('property', 'og:site_name', meta.ogSiteName)
    upsertMetaTag('property', 'og:title', meta.title)
    upsertMetaTag('property', 'og:description', meta.description)
    upsertMetaTag('property', 'og:locale', meta.ogLocale)
    upsertMetaTag('property', 'og:image', meta.ogImage)
    upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt)
    if (meta.ogUrl) {
      upsertMetaTag('property', 'og:url', meta.ogUrl)
    }

    // Twitter Card metadata
    upsertMetaTag('name', 'twitter:card', meta.twitterCard)
    upsertMetaTag('name', 'twitter:title', meta.title)
    upsertMetaTag('name', 'twitter:description', meta.description)
    upsertMetaTag('name', 'twitter:image', meta.ogImage)
    upsertMetaTag('name', 'twitter:image:alt', meta.ogImageAlt)

    // Structured Data (Organization & WebSite)
    const ldId = 'aquaflow-structured-data'
    let ldScript = document.getElementById(ldId)
    if (!ldScript) {
      ldScript = document.createElement('script')
      ldScript.id = ldId
      ldScript.type = 'application/ld+json'
      document.head.appendChild(ldScript)
    }
    ldScript.textContent = JSON.stringify(buildStructuredData(config))
  }, [pathname, config])

  return null
}
