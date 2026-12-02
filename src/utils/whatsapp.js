import { SITE_CONFIG } from '../data/siteConfig'

/**
 * Generates a pre-filled WhatsApp enquiry URL for quick product or floating CTAs
 * using the centralized phone number in `src/data/siteConfig.js`.
 * @param {{ name?: string, size?: string } | null} [product]
 * @param {string} [phoneNumber]
 * @returns {string}
 */
export function createWhatsAppEnquiryUrl(
  product = null,
  phoneNumber = SITE_CONFIG.contact.whatsappNumber,
) {
  const cleanNumber = String(phoneNumber || '').replace(/[^\d]/g, '')
  const message = product
    ? `Hello ${SITE_CONFIG.brandName}, I would like to enquire about bulk/wholesale availability and pricing for: ${product.name} (${product.size}).`
    : SITE_CONFIG.whatsapp.defaultMessage

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Builds a clean multi-line WhatsApp enquiry message from validated contact form values.
 * @param {Record<string, string>} values
 * @param {string} [brandName]
 * @returns {string}
 */
export function formatEnquiryWhatsAppMessage(
  values = {},
  brandName = SITE_CONFIG.brandName,
) {
  const lines = [
    `Hello ${brandName}, I would like to enquire about bottled water supply:`,
    '',
    `Full Name: ${String(values.fullName || '').trim()}`,
  ]

  if (String(values.companyName || '').trim()) {
    lines.push(`Company Name: ${values.companyName.trim()}`)
  }

  lines.push(`Phone Number: ${String(values.phone || '').trim()}`)

  if (String(values.email || '').trim()) {
    lines.push(`Email: ${values.email.trim()}`)
  }

  if (String(values.enquiryType || '').trim()) {
    lines.push(`Enquiry Type: ${values.enquiryType.trim()}`)
  }

  if (String(values.productLabel || values.product || '').trim()) {
    lines.push(`Product: ${(values.productLabel || values.product).trim()}`)
  }

  if (String(values.bottleSize || '').trim()) {
    lines.push(`Bottle Size: ${values.bottleSize.trim()}`)
  }

  if (String(values.quantity || '').trim()) {
    lines.push(`Required Quantity: ${values.quantity.trim()}`)
  }

  if (String(values.deliveryLocation || '').trim()) {
    lines.push(`Delivery Location: ${values.deliveryLocation.trim()}`)
  }

  if (String(values.message || '').trim()) {
    lines.push('', `Message: ${values.message.trim()}`)
  }

  return lines.join('\n')
}

/**
 * Generates a complete WhatsApp redirect URL containing the formatted enquiry message,
 * using the centralized editable WhatsApp number in `src/data/siteConfig.js`.
 * @param {Record<string, string>} values
 * @param {string} [phoneNumber]
 * @param {string} [brandName]
 * @returns {string}
 */
export function createDetailedWhatsAppEnquiryUrl(
  values = {},
  phoneNumber = SITE_CONFIG.contact.whatsappNumber,
  brandName = SITE_CONFIG.brandName,
) {
  const cleanNumber = String(phoneNumber || '').replace(/[^\d]/g, '')
  const formattedText = formatEnquiryWhatsAppMessage(values, brandName)
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(formattedText)}`
}
