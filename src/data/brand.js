import { SITE_CONFIG } from './siteConfig'

/**
 * Core brand & centralized company metadata backed by `SITE_CONFIG`.
 */
export const BRAND = {
  name: SITE_CONFIG.brandName,
  shortTagline: 'Pure Water Supply',
  fullName: `${SITE_CONFIG.brandName} Bottled Water & Distribution`,
  tagline: 'Every Drop. Pure Refreshment.',
  subTagline: SITE_CONFIG.companyDescription,
  palette: {
    oceanDeep: '#063B46',
    aquaTeal: '#00AFA5',
    freshMint: '#80E5D6',
    iceWhite: '#E9FAF7',
    pureWhite: '#FFFFFF',
    waterBlue: '#D8F0FF',
  },
  company: {
    storyPlaceholder:
      'Editable placeholder: Add your company story, background, and purpose here.',
    locationPlaceholder: SITE_CONFIG.contact.address,
    experiencePlaceholder:
      'Editable placeholder: Confirm years of operation or industry experience.',
    businessInfoPlaceholder:
      'Editable placeholder: Add official registration, business type, or service hours.',
  },
  supplyHighlights: [
    { label: 'Supply Focus', value: 'Retail & Bulk' },
    { label: 'Bottle Range', value: 'Configurable' },
    { label: 'Packaging', value: 'Sealed Cases' },
    { label: 'Enquiries', value: 'WhatsApp Ready' },
  ],
  contact: {
    email: SITE_CONFIG.contact.email,
    phone: SITE_CONFIG.contact.phoneNumber,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    dispatchHours: SITE_CONFIG.contact.hoursPlaceholder,
    headquarters: SITE_CONFIG.contact.address,
  },
}
