/**
 * Centralized site, contact, and footer configuration for AquaFlow.
 *
 * Replace the placeholder values below with the company's verified contact
 * details, address, description, and social media URLs before publishing.
 */
export const SITE_CONFIG = {
  brandName: 'AquaFlow',
  companyDescription:
    'Quality packaged drinking water supplier supporting retail counters, wholesale distributors, commercial workspaces, and bulk supply requirements.',
  contact: {
    // Enter country code + digits only for WhatsApp (e.g. '919876543210')
    whatsappNumber: '0000000000',
    // Enter dialable phone number (rendered with tel: link)
    phoneNumber: '+00 00000 00000',
    phoneNote: 'Placeholder phone — update in src/data/siteConfig.js',
    // Enter business email address (rendered with mailto: link)
    email: 'enquiry@example.com',
    emailNote: 'Placeholder email — update in src/data/siteConfig.js',
    // Enter confirmed business/distribution address
    address: 'Editable Business Address (Update in src/data/siteConfig.js)',
    hoursPlaceholder: 'Editable Service Hours (Update in src/data/siteConfig.js)',
  },
  whatsapp: {
    tooltipText: 'Enquire on WhatsApp',
    defaultMessage:
      'Hello AquaFlow, I would like to enquire about bottled drinking water supply and pricing.',
  },
  quickContact: {
    mobileCtaLabel: 'Quick Enquiry',
    mobileSubLabel: 'Get bulk or retail supply pricing',
  },
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/',
      enabled: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/',
      enabled: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/',
      enabled: true,
    },
  ],
  footer: {
    ctaTitle: 'Ready to Stay Refreshed?',
    ctaSubtitle:
      'Contact us for bottled water supply, wholesale and bulk enquiries.',
    quoteCtaLabel: 'Get a Quote',
    whatsappCtaLabel: 'WhatsApp Us',
    copyrightNote: 'Packaged Drinking Water Supply & Distribution.',
  },
  seo: {
    // Replace with your verified production domain (no trailing slash) before publishing
    siteUrl: 'https://example.com',
    defaultTitle: 'AquaFlow — Pure Bottled Drinking Water Supply & Bulk Distribution',
    defaultDescription:
      'Quality packaged drinking water supplier supporting retail counters, wholesale distributors, commercial workspaces, events, and bulk supply enquiries.',
    ogImagePath: '/og-image.jpg',
    ogImageAlt: 'AquaFlow packaged drinking water bottles and bulk distribution overview',
    twitterCard: 'summary_large_image',
    locale: 'en_US',
    routes: {
      '/': {
        title: 'AquaFlow — Pure Bottled Drinking Water Supply & Bulk Distribution',
        description:
          'Quality packaged drinking water supplier supporting retail counters, wholesale distributors, commercial workspaces, events, and bulk supply enquiries.',
        canonicalPath: '/',
        changefreq: 'weekly',
        priority: '1.0',
      },
      '/products': {
        title: 'Bottled Water Product Range | AquaFlow',
        description:
          'Browse packaged drinking water bottle formats including small, standard, family sizes, and bulk containers configured for retail and bulk supply.',
        canonicalPath: '/products',
        changefreq: 'weekly',
        priority: '0.9',
      },
      '/packaging': {
        title: 'Packaging & Case Formats | AquaFlow',
        description:
          'Explore multi-bottle shrink cases, sealed caps, and palletized packaged drinking water configurations for commercial and wholesale distribution.',
        canonicalPath: '/packaging',
        changefreq: 'monthly',
        priority: '0.8',
      },
      '/supply': {
        title: 'Water Bottle Supply & Distribution | AquaFlow',
        description:
          'Structured bottled drinking water supply services supporting retail counters, wholesale accounts, corporate workspaces, and events.',
        canonicalPath: '/supply',
        changefreq: 'weekly',
        priority: '0.9',
      },
      '/enquiry': {
        title: 'Wholesale & Bulk Water Enquiry | AquaFlow',
        description:
          'Submit retail, wholesale, commercial, event, or bulk bottled drinking water supply enquiries directly to continue on WhatsApp.',
        canonicalPath: '/enquiry',
        changefreq: 'monthly',
        priority: '0.8',
      },
    },
    notFound: {
      title: 'Page Not Found | AquaFlow',
      description:
        'The requested page could not be found. Explore AquaFlow packaged drinking water options or submit a supply enquiry.',
    },
  },
}

/**
 * Formats a clean `tel:` href from a configured phone string.
 * @param {string} phone
 * @returns {string}
 */
export function toTelHref(phone = SITE_CONFIG.contact.phoneNumber) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '')
  return `tel:${cleaned || '0000000000'}`
}

/**
 * Formats a clean `mailto:` href from a configured email string.
 * @param {string} email
 * @returns {string}
 */
export function toMailtoHref(email = SITE_CONFIG.contact.email) {
  return `mailto:${String(email || '').trim()}`
}
