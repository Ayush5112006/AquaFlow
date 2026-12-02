/**
 * Validates fields for the Contact & Quotation enquiry form.
 * - Full Name: required
 * - Phone Number: required (7–15 digits allowing common formatting characters)
 * - Email: optional, validated when provided
 * - Product: required
 *
 * @param {{
 *   fullName?: string,
 *   phone?: string,
 *   email?: string,
 *   product?: string
 * }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateEnquiryForm(values = {}) {
  const errors = {}

  const fullName = String(values.fullName || '').trim()
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  const rawPhone = String(values.phone || '').trim()
  const digitCount = rawPhone.replace(/\D/g, '').length
  if (!rawPhone) {
    errors.phone = 'Please enter your phone number.'
  } else if (digitCount < 7 || digitCount > 15 || !/^[+\d\s().-]+$/.test(rawPhone)) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).'
  }

  const email = String(values.email || '').trim()
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.'
  }

  const product = String(values.product || '').trim()
  if (!product) {
    errors.product = 'Please select a bottled water product.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
