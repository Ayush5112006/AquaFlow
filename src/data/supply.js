import distributionStagingImg from '../assets/images/distribution-staging.jpg'
import productBulk20LImg from '../assets/images/products/product-bulk-20l.jpg'
import productSmall250mlImg from '../assets/images/products/product-small-250ml.jpg'
import productStandard500mlImg from '../assets/images/products/product-standard-500ml.jpg'

/**
 * Editable demo supply & distribution categories for AquaFlow.
 *
 * Configuration guide:
 * - Toggle `enabled: false` for any supply channel not offered by the client.
 * - Do not hardcode unconfirmed delivery locations, timelines, fleet sizes, or MOQs here;
 *   replace `editableNote` fields only with details verified by the business.
 */
export const SUPPLY_SECTION = {
  eyebrow: 'Supply & Distribution',
  title: 'Reliable Supply for Every Requirement',
  subtitle: 'Water supply solutions for businesses, retailers and bulk customers.',
  ctaLabel: 'Discuss Your Supply Requirements',
  distributionPhoto: {
    src: distributionStagingImg,
    alt: 'Neatly stacked shrink-wrapped cases of bottled drinking water staged on pallets in a clean distribution bay',
    badge: 'Distribution Staging · Editable',
  },
}

export const SUPPLY_CATEGORIES = [
  {
    id: 'retail-supply',
    title: 'Retail Supply',
    icon: 'Store',
    tag: 'Demo Category · Editable',
    description:
      'Consistent packaged drinking water stock for supermarkets, convenience stores, cafes, and local retail outlets.',
    editableNote: 'Editable: Confirm supported retail formats and restock terms on enquiry.',
    enabled: true,
  },
  {
    id: 'wholesale-supply',
    title: 'Wholesale Supply',
    icon: 'Warehouse',
    tag: 'Demo Category · Editable',
    description:
      'Structured multi-case supply solutions built for wholesale trade buyers, regional stockists, and resellers.',
    editableNote: 'Editable: Confirm wholesale pack configurations and trade pricing directly.',
    enabled: true,
  },
  {
    id: 'bulk-orders',
    title: 'Bulk Orders',
    icon: 'Boxes',
    tag: 'Demo Category · Editable',
    description:
      'High-volume bottled water allocations tailored for institutional buyers, hospitality groups, and large-scale orders.',
    editableNote: 'Editable: Confirm order volumes and dispatch coordination with our team.',
    enabled: true,
  },
  {
    id: 'office-commercial',
    title: 'Office & Commercial Supply',
    icon: 'Building2',
    tag: 'Demo Category · Editable',
    description:
      'Dependable drinking water supply for corporate offices, workspaces, studios, and commercial facilities.',
    editableNote: 'Editable: Confirm preferred bottle sizes or dispenser formats if offered.',
    enabled: true,
  },
  {
    id: 'event-function',
    title: 'Event & Function Supply',
    icon: 'CalendarCheck2',
    tag: 'Demo Category · Editable',
    description:
      'Organized bottled water supply for conferences, weddings, community gatherings, and hosted functions.',
    editableNote: 'Editable: Confirm event quantities and scheduling requirements in advance.',
    enabled: true,
  },
  {
    id: 'distributor-enquiries',
    title: 'Distributor Enquiries',
    icon: 'Network',
    tag: 'Demo Category · Editable',
    description:
      'Partnership intake for regional distributors and channel partners looking to carry AquaFlow bottled water.',
    editableNote: 'Editable: Confirm partnership territories and commercial terms via enquiry.',
    enabled: true,
  },
]

export const SUPPLY_ROUTE_STAGES = [
  {
    id: 'staging',
    step: '01',
    label: 'Order Staging',
    detail: 'Sealed cases prepared per request',
  },
  {
    id: 'dispatch',
    step: '02',
    label: 'Coordinated Dispatch',
    detail: 'Scheduled loading & route handoff',
  },
  {
    id: 'delivery',
    step: '03',
    label: 'Partner Delivery',
    detail: 'Retail, commercial & event drop-off',
  },
]

export const SUPPLY_BOTTLE_VISUALS = [
  { id: 'small', label: 'Compact', src: productSmall250mlImg },
  { id: 'standard', label: 'Standard', src: productStandard500mlImg },
  { id: 'bulk', label: 'Bulk', src: productBulk20LImg },
]

/**
 * Returns only client-confirmed / enabled supply categories.
 */
export function getConfirmedSupplyCategories(list = SUPPLY_CATEGORIES) {
  return list.filter((item) => item.enabled !== false)
}
