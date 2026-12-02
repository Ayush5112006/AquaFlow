import { getConfiguredProducts } from './products'

/**
 * Editable Contact & Quotation section metadata and dropdown choices.
 */
export const CONTACT_SECTION = {
  eyebrow: 'Contact & Quotation',
  title: "Let's Talk About Your Water Supply Needs",
  subtitle:
    'Share your product preferences and supply requirements below. Your enquiry details will be formatted and continued directly via WhatsApp.',
  submitLabel: 'Continue Enquiry on WhatsApp',
}

export const ENQUIRY_TYPES = [
  { id: 'retail', label: 'Retail' },
  { id: 'wholesale', label: 'Wholesale' },
  { id: 'distributor', label: 'Distributor' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'event', label: 'Event / Function' },
  { id: 'bulk', label: 'Bulk Order' },
  { id: 'other', label: 'Other' },
]

/**
 * Maps URL channel query hints (e.g. ?channel=hospitality) to Enquiry Type labels.
 */
export const CHANNEL_QUERY_MAP = {
  retail: 'Retail',
  wholesale: 'Wholesale',
  distributor: 'Distributor',
  corporate: 'Corporate',
  hospitality: 'Corporate',
  events: 'Event / Function',
  event: 'Event / Function',
  bulk: 'Bulk Order',
}

/**
 * Builds selectable product options directly from configured entries in `src/data/products.js`.
 */
export function getEnquiryProductOptions() {
  const configured = getConfiguredProducts()
  return [
    ...configured.map((item) => ({
      id: item.id,
      label: `${item.name} (${item.size})`,
      size: item.size,
    })),
    {
      id: 'mixed-formats',
      label: 'Mixed / Multiple Bottle Formats',
      size: 'Mixed Sizes',
    },
  ]
}

/**
 * Builds selectable bottle size options from configured products plus flexible choices.
 */
export function getEnquiryBottleSizes() {
  const configuredSizes = Array.from(
    new Set(getConfiguredProducts().map((item) => item.size)),
  )
  return [...configuredSizes, 'Mixed Sizes', 'Custom / To Discuss']
}
