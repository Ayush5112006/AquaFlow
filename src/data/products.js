import productBulk20LImg from '../assets/images/products/product-bulk-20l.jpg'
import productCapDetailImg from '../assets/images/products/product-cap-detail.jpg'
import productCasePackImg from '../assets/images/products/product-case-pack.jpg'
import productFamily2LImg from '../assets/images/products/product-family-2l.jpg'
import productLarge1LImg from '../assets/images/products/product-large-1l.jpg'
import productSmall250mlImg from '../assets/images/products/product-small-250ml.jpg'
import productStandard500mlImg from '../assets/images/products/product-standard-500ml.jpg'

/**
 * Product category filter tabs matching the showcase UI.
 */
export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'small', label: 'Small Bottles' },
  { id: 'regular', label: 'Regular Bottles' },
  { id: 'large', label: 'Large Bottles' },
  { id: 'bulk', label: 'Bulk Jars' },
]

/**
 * Centralized editable sample product catalog for AquaFlow.
 *
 * All bottle photography can be replaced directly from `src/assets/images/products/`.
 * Toggle `enabled: false` on any item not offered by the supplier.
 */
export const PRODUCTS = [
  {
    id: 'small-bottle',
    name: 'Small Drinking Water Bottle',
    category: 'small',
    size: '250ml',
    image: productSmall250mlImg,
    images: [
      { id: 'front', label: 'Bottle View', src: productSmall250mlImg },
      { id: 'case', label: 'Case Layout', src: productCasePackImg },
      { id: 'seal', label: 'Cap Detail', src: productCapDetailImg },
    ],
    shortDescription:
      'Compact single-serve bottle suited for events, hospitality welcome trays, and quick distribution.',
    description:
      'A compact drinking water format designed for convenient serving at conferences, hospitality reception desks, catering setups, and single-serve retail distribution.',
    packagingType: 'Case Pack (Editable)',
    packagingDetails:
      'Supplied in multi-bottle shrink or carton cases. Exact units per case and sleeve options can be customized per order.',
    availability: 'Sample Placeholder · Confirm on Enquiry',
    availableOptions: [
      'Retail & event case orders',
      'Custom sleeve enquiry option',
      'Scheduled bulk supply',
    ],
    supports3DPreview: true,
    enquiryCta: 'Request Quote',
    enabled: true,
  },
  {
    id: 'standard-bottle',
    name: 'Standard Drinking Water Bottle',
    category: 'regular',
    size: '500ml',
    image: productStandard500mlImg,
    images: [
      { id: 'front', label: 'Bottle View', src: productStandard500mlImg },
      { id: 'case', label: 'Case Layout', src: productCasePackImg },
      { id: 'seal', label: 'Cap Detail', src: productCapDetailImg },
    ],
    shortDescription:
      'Everyday grab-and-go bottle format designed for retail counters, cafes, and event hydration.',
    description:
      'Balanced everyday bottle size crafted for supermarkets, convenience counters, office pantries, and outdoor event hydration stations.',
    packagingType: 'Shrink / Case Pack (Editable)',
    packagingDetails:
      'Available in stackable shrink-wrapped cases or carton trays formatted for retail shelving and wholesale storage.',
    availability: 'Sample Placeholder · Confirm on Enquiry',
    availableOptions: [
      'Retail shelf replenishment',
      'Wholesale multi-case supply',
      'Event hydration staging',
    ],
    supports3DPreview: true,
    enquiryCta: 'Request Quote',
    enabled: true,
  },
  {
    id: 'large-bottle-1l',
    name: 'Large Drinking Water Bottle',
    category: 'large',
    size: '1L',
    image: productLarge1LImg,
    images: [
      { id: 'front', label: 'Bottle View', src: productLarge1LImg },
      { id: 'case', label: 'Case Layout', src: productCasePackImg },
      { id: 'seal', label: 'Cap Detail', src: productCapDetailImg },
    ],
    shortDescription:
      'Extended-volume table and retail bottle crafted for dining venues, offices, and grocery shelves.',
    description:
      'Generous personal or shared table format suited to dining tables, hotels, meeting rooms, and retail beverage aisles.',
    packagingType: 'Carton / Shrink Case (Editable)',
    packagingDetails:
      'Packed in protective wholesale cases designed for clean warehousing and straightforward store distribution.',
    availability: 'Sample Placeholder · Confirm on Enquiry',
    availableOptions: [
      'Hospitality & dining supply',
      'Grocery & retail stocking',
      'Mixed-size pallet orders',
    ],
    supports3DPreview: true,
    enquiryCta: 'Request Quote',
    enabled: true,
  },
  {
    id: 'large-bottle-2l',
    name: 'Family Drinking Water Bottle',
    category: 'large',
    size: '2L',
    image: productFamily2LImg,
    images: [
      { id: 'front', label: 'Bottle View', src: productFamily2LImg },
      { id: 'case', label: 'Case Layout', src: productCasePackImg },
      { id: 'seal', label: 'Cap Detail', src: productCapDetailImg },
    ],
    shortDescription:
      'Multi-serve bottled water format tailored for retail grocery packs, group travel, and pantry stocking.',
    description:
      'Higher-capacity bottled option built for multi-person consumption across supermarkets, group catering, and commercial breakrooms.',
    packagingType: 'Multi-Pack Case (Editable)',
    packagingDetails:
      'Supplied in reinforced multi-bottle cases suitable for retail aisles and bulk stockists.',
    availability: 'Sample Placeholder · Confirm on Enquiry',
    availableOptions: [
      'Supermarket & grocery supply',
      'Bulk distributor allocations',
      'Commercial pantry orders',
    ],
    supports3DPreview: false,
    enquiryCta: 'Request Quote',
    enabled: true,
  },
  {
    id: 'bulk-water-jar',
    name: 'Bulk Drinking Water Jar',
    category: 'bulk',
    size: '20L',
    image: productBulk20LImg,
    images: [
      { id: 'front', label: 'Jar View', src: productBulk20LImg },
      { id: 'seal', label: 'Cap Detail', src: productCapDetailImg },
    ],
    shortDescription:
      'High-capacity sealed dispenser jar offered for workplace pantries, commercial floors, and bulk buyers.',
    description:
      'High-volume dispenser container intended for offices, commercial facilities, institutions, and high-consumption hydration points when offered.',
    packagingType: 'Sealed Dispenser Jar (Editable)',
    packagingDetails:
      'Fitted with a sealed dispenser neck cap for clean transport and dispenser mounting.',
    availability: 'Offered If Configured · Confirm on Enquiry',
    availableOptions: [
      'Recurring workplace refills',
      'Commercial bulk supply',
      'Combined bottle + jar orders',
    ],
    supports3DPreview: false,
    enquiryCta: 'Request Quote',
    enabled: true,
  },
]

/**
 * Returns only enabled/configured products from the catalog.
 */
export function getConfiguredProducts(productsList = PRODUCTS) {
  return productsList.filter((item) => item.enabled !== false)
}
