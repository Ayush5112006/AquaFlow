import bulkShowcaseOceanImg from '../assets/images/bulk-showcase-ocean.jpg'

/**
 * Editable content & channel list for the Bulk-Order and Wholesale Enquiry section.
 *
 * Configuration guide:
 * - Toggle `enabled: false` on any enquiry category not offered.
 * - Do not add unconfirmed prices, delivery promises, or minimum order quantities.
 */
export const BULK_ENQUIRY_SECTION = {
  eyebrow: 'Bulk & Wholesale Desk',
  title: 'Need Bottled Water in Bulk?',
  subtitle:
    'Get in touch with us for wholesale, distribution and bulk bottled water requirements.',
  ctaLabel: 'Request Bulk Pricing',
  helperNote: 'Share your expected quantities and format preferences—our team will confirm availability and quotation details directly.',
  visual: {
    src: bulkShowcaseOceanImg,
    alt: 'Crystal-clear bottled drinking water with condensation droplets and aqua reflections on deep ocean backdrop',
    badge: 'Wholesale & Bulk Ready',
  },
}

export const BULK_ENQUIRY_FEATURES = [
  {
    id: 'wholesale-enquiries',
    title: 'Wholesale Enquiries',
    description: 'Trade case allocations and multi-pack orders tailored to wholesale buyers.',
    icon: 'Warehouse',
    enabled: true,
  },
  {
    id: 'retailer-enquiries',
    title: 'Retailer Enquiries',
    description: 'Shelf-ready bottled water stock for supermarkets, grocers, and retail counters.',
    icon: 'Store',
    enabled: true,
  },
  {
    id: 'distributor-enquiries',
    title: 'Distributor Enquiries',
    description: 'Regional channel discussions for distribution partners expanding beverage coverage.',
    icon: 'Network',
    enabled: true,
  },
  {
    id: 'corporate-supply',
    title: 'Corporate Supply',
    description: 'Consistent drinking water supply for offices, campuses, and workplace facilities.',
    icon: 'Building2',
    enabled: true,
  },
  {
    id: 'event-function-supply',
    title: 'Event & Function Supply',
    description: 'Coordinated hydration orders for conferences, weddings, hospitality, and events.',
    icon: 'CalendarCheck2',
    enabled: true,
  },
  {
    id: 'custom-supply-requirements',
    title: 'Custom Supply Requirements',
    description: 'Flexible bottle mix combinations and custom scheduling discussed directly with our team.',
    icon: 'SlidersHorizontal',
    enabled: true,
  },
]

/**
 * Returns only enabled bulk enquiry feature items.
 */
export function getEnabledBulkFeatures(features = BULK_ENQUIRY_FEATURES) {
  return features.filter((item) => item.enabled !== false)
}
