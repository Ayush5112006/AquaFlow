import companyFacilityImg from '../assets/images/company-facility.jpg'
import { BRAND } from './brand'

/**
 * Editable About Us content powered by centralized `BRAND` data.
 * Update `BRAND.name` or `BRAND.company` in `src/data/brand.js` to customize
 * company name, story, location, experience, and business details globally.
 */
export const ABOUT_SECTION = {
  eyebrow: 'About Us',
  title: 'Delivering Refreshment with Reliability',
  image: {
    src: companyFacilityImg,
    alt: 'Spotless modern bottled water staging and glass-partitioned facility interior',
    badge: 'Company Overview',
  },
}

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'bottled-water-products',
    icon: 'Droplets',
    title: 'Bottled Water Products',
    description:
      'Clean packaged drinking water options adaptable across compact, standard, large, and bulk container formats.',
  },
  {
    id: 'supply-distribution',
    icon: 'Truck',
    title: 'Supply & Distribution',
    description:
      'Orderly case preparation and coordinated scheduling supporting retail storefronts, warehouses, and institutions.',
  },
  {
    id: 'customer-service',
    icon: 'HeartHandshake',
    title: 'Customer Service',
    description:
      'Responsive, direct support from initial product and volume enquiries through ongoing replenishment.',
  },
  {
    id: 'wholesale-bulk',
    icon: 'Boxes',
    title: 'Wholesale & Bulk Requirements',
    description:
      'Dedicated supply planning tailored for wholesalers, distributors, offices, and large event gatherings.',
  },
]

/**
 * Builds the 5 editable company placeholder rows using centralized `BRAND` data.
 */
export function getCompanyProfileFields(brand = BRAND) {
  return [
    { id: 'company-name', label: 'Company Name', value: brand.name },
    { id: 'company-story', label: 'Company Story', value: brand.company.storyPlaceholder },
    { id: 'location', label: 'Location', value: brand.company.locationPlaceholder },
    { id: 'experience', label: 'Experience', value: brand.company.experiencePlaceholder },
    {
      id: 'business-info',
      label: 'Business Information',
      value: brand.company.businessInfoPlaceholder,
    },
  ]
}
