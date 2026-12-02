import condensationBottleImg from '../assets/images/condensation-bottle.jpg'

/**
 * Editable quality, trust, and visual showcase content for AquaFlow.
 *
 * Replace any placeholder values marked below once confirmed by the business
 * (such as regulatory license IDs, packaging specs, or dispatch schedules).
 */
export const QUALITY_SECTION = {
  eyebrow: 'Quality & Supply Care',
  title: 'Freshness You Can Trust',
  subtitle:
    'Clean presentation, sealed packaging, and attentive distribution structured around retail, hospitality, and bulk water requirements.',
}

export const QUALITY_PILLARS = [
  {
    id: 'quality-supply',
    icon: 'Droplets',
    title: 'Quality-Focused Supply',
    description:
      'Dedicated bottled water sourcing and orderly batch preparation designed to support dependable commercial supply.',
    editableNote:
      'Editable placeholder: Confirm water handling processes or source details with the company.',
  },
  {
    id: 'hygienic-packaging',
    icon: 'ShieldCheck',
    title: 'Hygienic Packaging',
    description:
      'Tamper-evident closures and protective outer case wrapping designed to keep bottles clean through warehousing and delivery.',
    editableNote:
      'Editable placeholder: Confirm packaging materials, closure specs, or regulatory registration details.',
  },
  {
    id: 'reliable-distribution',
    icon: 'Truck',
    title: 'Reliable Distribution',
    description:
      'Coordinated scheduling and case-level dispatch built around supermarket restocks, wholesalers, and event timelines.',
    editableNote:
      'Editable placeholder: Add verified delivery zones, transit lead times, and dispatch windows.',
  },
  {
    id: 'customer-service',
    icon: 'HeartHandshake',
    title: 'Customer-Focused Service',
    description:
      'Clear communication and responsive order coordination from first pricing enquiry through recurring deliveries.',
    editableNote:
      'Editable placeholder: Confirm dedicated account support hours and bulk order assistance terms.',
  },
]

export const CONDENSATION_SHOWCASE = {
  image: condensationBottleImg,
  imageAlt:
    'Clear bottled drinking water covered in cool condensation droplets with soft aqua light reflections',
  badge: 'Condensation & Light Reflections',
  title: 'Crisp Presentation, Ready for Every Shelf',
  description:
    'Clean transparent bottle clarity paired with cool condensation droplets and balanced aqua reflections—built to stand out in chillers, dining rooms, and event displays.',
  confirmPlaceholders: [
    {
      label: 'Certifications & Licensing',
      value: 'Editable placeholder — confirm applicable registrations with company',
    },
    {
      label: 'Quality & Testing Info',
      value: 'Editable placeholder — add verified company documentation when ready',
    },
    {
      label: 'Storage & Handling',
      value: 'Editable placeholder — confirm recommended storage conditions',
    },
  ],
}
