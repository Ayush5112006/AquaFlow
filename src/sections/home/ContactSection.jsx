import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Container } from '../../components/layout/Container'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import { BRAND } from '../../data/brand'
import { toMailtoHref, toTelHref } from '../../data/siteConfig'
import {
  CONTACT_SECTION,
  ENQUIRY_TYPES,
  getEnquiryBottleSizes,
  getEnquiryProductOptions,
} from '../../data/enquiry'
import { cn } from '../../utils/cn'
import { validateEnquiryForm } from '../../utils/enquiryValidation'
import {
  createDetailedWhatsAppEnquiryUrl,
  createWhatsAppEnquiryUrl,
  formatEnquiryWhatsAppMessage,
} from '../../utils/whatsapp'

const INPUT_BASE_CLASS =
  'w-full rounded-2xl border bg-ice-white/40 px-4 py-3 text-sm text-ocean-deep placeholder:text-ocean-deep/45 transition-all duration-200 focus:bg-pure-white focus:outline-none focus:ring-2'

const INPUT_NORMAL_CLASS =
  'border-ocean-deep/14 hover:border-aqua-teal/45 focus:border-aqua-teal focus:ring-aqua-teal/20'

const INPUT_ERROR_CLASS =
  'border-[#BE123C]/70 bg-[#FFF1F2]/50 focus:border-[#BE123C] focus:ring-[#BE123C]/15'

/**
 * Frontend-only Contact & Quotation section.
 * Validates all 10 enquiry fields, builds a formatted WhatsApp message using
 * the centralized WhatsApp number, and guides users to continue on WhatsApp.
 */
export function ContactSection({
  brand = BRAND,
  prefilledProduct = null,
  prefillSeq = 0,
  defaultEnquiryType = ENQUIRY_TYPES[0].label,
}) {
  const prefersReducedMotion = useReducedMotion()
  const formRef = useRef(null)

  const productOptions = useMemo(() => getEnquiryProductOptions(), [])
  const bottleSizes = useMemo(() => getEnquiryBottleSizes(), [])

  const [formState, setFormState] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    product: '',
    bottleSize: '',
    enquiryType: '',
    quantity: '',
    deliveryLocation: '',
    message: '',
    productTouchedSeq: -1,
    sizeTouchedSeq: -1,
    enquiryTypeTouched: false,
  })

  const [errors, setErrors] = useState({})
  const [continuation, setContinuation] = useState(null)
  const [copied, setCopied] = useState(false)

  // Derive active selections cleanly; new Quote button selections always override prior manual edits
  const isProductEditedForSeq = formState.productTouchedSeq === prefillSeq
  const isSizeEditedForSeq = formState.sizeTouchedSeq === prefillSeq

  const activeProduct = isProductEditedForSeq
    ? formState.product
    : prefilledProduct?.id || productOptions[0]?.id || ''

  const matchedProductObj =
    productOptions.find((item) => item.id === activeProduct) || productOptions[0]

  const activeBottleSize = isSizeEditedForSeq
    ? formState.bottleSize
    : (isProductEditedForSeq
      ? matchedProductObj?.size
      : prefilledProduct?.size || matchedProductObj?.size) ||
    bottleSizes[0] ||
    ''

  const activeEnquiryType = formState.enquiryTypeTouched
    ? formState.enquiryType
    : defaultEnquiryType || ENQUIRY_TYPES[0].label

  const handleFieldChange = (field, value) => {
    setFormState((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'product') {
        next.productTouchedSeq = prefillSeq
        next.sizeTouchedSeq = -1
        const picked = productOptions.find((p) => p.id === value)
        if (picked) {
          next.bottleSize = picked.size
        }
      }
      if (field === 'bottleSize') next.sizeTouchedSeq = prefillSeq
      if (field === 'enquiryType') next.enquiryTypeTouched = true
      return next
    })

    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const payload = {
      ...formState,
      product: activeProduct,
      productLabel: matchedProductObj?.label || activeProduct,
      bottleSize: activeBottleSize,
      enquiryType: activeEnquiryType,
    }

    const validation = validateEnquiryForm(payload)

    if (!validation.isValid) {
      setErrors(validation.errors)
      setContinuation(null)

      const firstErrorField = Object.keys(validation.errors)[0]
      if (firstErrorField && formRef.current) {
        const targetEl = formRef.current.querySelector(`[name="${firstErrorField}"]`)
        if (targetEl && typeof targetEl.focus === 'function') {
          targetEl.focus()
        }
      }
      return
    }

    setErrors({})
    const whatsappUrl = createDetailedWhatsAppEnquiryUrl(
      payload,
      brand.contact.whatsappNumber,
      brand.name,
    )
    const formattedMessage = formatEnquiryWhatsAppMessage(payload, brand.name)

    setContinuation({
      url: whatsappUrl,
      message: formattedMessage,
    })
    setCopied(false)

    if (typeof window !== 'undefined') {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleCopyMessage = async () => {
    if (!continuation?.message || typeof navigator === 'undefined' || !navigator.clipboard) {
      return
    }
    try {
      await navigator.clipboard.writeText(continuation.message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const hasErrors = Object.keys(errors).length > 0

  return (
    <Section
      id="contact"
      aria-labelledby="contact-heading"
      surface="ice"
      spacing="lg"
      className="scroll-mt-20"
    >
      <div id="enquiry" className="scroll-mt-24" aria-hidden="true" />

      {/* Soft Aqua Ambient Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-[10%] h-80 w-80 rounded-full bg-water-blue/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] h-96 w-96 rounded-full bg-fresh-mint/25 blur-3xl"
      />
      <FloatingDroplets
        density="minimal"
        includeBubbles
        includeCondensation
        tone="light"
      />

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Heading, Guidance & Direct Contact Card */}
          <div className="lg:col-span-4">
            <Eyebrow>{CONTACT_SECTION.eyebrow}</Eyebrow>
            <Heading id="contact-heading" level={2} className="mt-4 text-3xl sm:text-4xl">
              {CONTACT_SECTION.title}
            </Heading>
            <Text variant="lead" className="mt-4">
              {CONTACT_SECTION.subtitle}
            </Text>

            {/* Direct Contact Details Card */}
            <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-ocean-deep/10 bg-pure-white/90 p-6 shadow-water-md backdrop-blur-md">
              <WaterSplash
                variant="ambient"
                trigger="scroll"
                intensity="subtle"
                className="pointer-events-none absolute -top-8 -right-8 h-36 w-40 opacity-50"
              />

              <Badge tone="aqua" dot>
                Direct WhatsApp Continuation
              </Badge>

              <ul className="mt-5 space-y-4 text-sm text-ocean-deep/85">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep/75">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={toTelHref(brand.contact.phone)}
                      className="font-medium text-ocean-deep transition-colors hover:text-aqua-teal"
                    >
                      {brand.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep/75">
                      Email
                    </span>
                    <a
                      href={toMailtoHref(brand.contact.email)}
                      className="break-all font-medium text-ocean-deep transition-colors hover:text-aqua-teal"
                    >
                      {brand.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ocean-deep/75">
                      Business Address
                    </span>
                    <span className="font-medium text-ocean-deep">{brand.contact.headquarters}</span>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-ocean-deep/8 pt-5">
                <Button
                  href={createWhatsAppEnquiryUrl(null, brand.contact.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  fullWidth
                  leftIcon={MessageCircle}
                >
                  Open Direct WhatsApp Chat
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side: Rounded Aqua & White Quotation Form */}
          <div className="lg:col-span-8">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              data-testid="enquiry-form"
              className="rounded-[1.75rem] border border-ocean-deep/10 bg-pure-white p-5 shadow-water-lg sm:rounded-[2rem] sm:p-8 lg:p-10"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-ocean-deep/8 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ocean-deep">
                    Supply &amp; Quotation Enquiry
                  </h3>
                  <p className="mt-1 text-xs text-ocean-deep/75">
                    Fields marked with <span className="font-semibold text-[#007A74]">*</span> are required. Continues via WhatsApp—no details are stored here.
                  </p>
                </div>
                <Badge tone="ice">Frontend Enquiry</Badge>
              </div>

              {/* Validation Error Summary */}
              {hasErrors && (
                <div
                  role="alert"
                  data-testid="form-error-summary"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-[#BE123C]/30 bg-[#FFF1F2] p-4 text-sm text-[#9F1239]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Please check the highlighted fields below before continuing to WhatsApp.</span>
                </div>
              )}

              {/* WhatsApp Continuation Notice (Shown after valid submit) */}
              <AnimatePresence>
                {continuation && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    data-testid="whatsapp-continuation-notice"
                    className="mb-7 rounded-2xl border border-aqua-teal/40 bg-ice-white p-5 shadow-water-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-aqua-teal text-pure-white">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <h4 className="font-display text-base font-bold text-ocean-deep">
                          Your enquiry will continue through WhatsApp
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-ocean-deep/80">
                          Your formatted message has been prepared and opened in WhatsApp. Send the message inside WhatsApp to complete your enquiry directly with {brand.name}. No data was saved or stored on this website.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2.5">
                          <Button
                            href={continuation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="aqua"
                            size="sm"
                            rightIcon={ExternalLink}
                            data-testid="whatsapp-continue-link"
                          >
                            Open WhatsApp
                          </Button>

                          <Button
                            type="button"
                            onClick={handleCopyMessage}
                            variant="secondary"
                            size="sm"
                            leftIcon={copied ? Check : Copy}
                            data-testid="copy-whatsapp-message"
                          >
                            {copied ? 'Message Copied' : 'Copy Message'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Full Name <span className="text-[#007A74]">*</span>
                  </label>
                  <input
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={cn(
                      INPUT_BASE_CLASS,
                      errors.fullName ? INPUT_ERROR_CLASS : INPUT_NORMAL_CLASS,
                    )}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" role="alert" className="mt-1.5 text-xs font-medium text-[#BE123C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Company Name */}
                <div>
                  <label
                    htmlFor="enquiry-company-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Company Name
                  </label>
                  <input
                    id="enquiry-company-name"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    value={formState.companyName}
                    onChange={(e) => handleFieldChange('companyName', e.target.value)}
                    placeholder="Business, store, or organization (optional)"
                    className={cn(INPUT_BASE_CLASS, INPUT_NORMAL_CLASS)}
                  />
                </div>

                {/* 3. Phone Number */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Phone Number <span className="text-[#007A74]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="e.g. +1 555 234 5678"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={cn(
                      INPUT_BASE_CLASS,
                      errors.phone ? INPUT_ERROR_CLASS : INPUT_NORMAL_CLASS,
                    )}
                  />
                  {errors.phone && (
                    <p id="error-phone" role="alert" className="mt-1.5 text-xs font-medium text-[#BE123C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* 4. Email */}
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Email
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formState.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="name@company.com (optional)"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={cn(
                      INPUT_BASE_CLASS,
                      errors.email ? INPUT_ERROR_CLASS : INPUT_NORMAL_CLASS,
                    )}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-[#BE123C]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* 5. Product */}
                <div>
                  <label
                    htmlFor="enquiry-product"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Product <span className="text-[#007A74]">*</span>
                  </label>
                  <select
                    id="enquiry-product"
                    name="product"
                    required
                    value={activeProduct}
                    onChange={(e) => handleFieldChange('product', e.target.value)}
                    aria-invalid={Boolean(errors.product)}
                    aria-describedby={errors.product ? 'error-product' : undefined}
                    className={cn(
                      INPUT_BASE_CLASS,
                      'cursor-pointer',
                      errors.product ? INPUT_ERROR_CLASS : INPUT_NORMAL_CLASS,
                    )}
                  >
                    <option value="">Select a product</option>
                    {productOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.product && (
                    <p id="error-product" role="alert" className="mt-1.5 text-xs font-medium text-[#BE123C]">
                      {errors.product}
                    </p>
                  )}
                </div>

                {/* 6. Bottle Size */}
                <div>
                  <label
                    htmlFor="enquiry-bottle-size"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Bottle Size
                  </label>
                  <select
                    id="enquiry-bottle-size"
                    name="bottleSize"
                    value={activeBottleSize}
                    onChange={(e) => handleFieldChange('bottleSize', e.target.value)}
                    className={cn(INPUT_BASE_CLASS, 'cursor-pointer', INPUT_NORMAL_CLASS)}
                  >
                    {bottleSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 7. Enquiry Type */}
                <div className="sm:col-span-2">
                  <span
                    id="enquiry-type-label"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Enquiry Type
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="enquiry-type-label"
                    className="flex flex-wrap gap-2"
                  >
                    {ENQUIRY_TYPES.map((type) => {
                      const isSelected = activeEnquiryType === type.label
                      return (
                        <button
                          key={type.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleFieldChange('enquiryType', type.label)}
                          data-testid={`enquiry-type-${type.id}`}
                          className={cn(
                            'rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer',
                            isSelected
                              ? 'border-ocean-deep bg-ocean-deep text-pure-white shadow-water-sm'
                              : 'border-ocean-deep/12 bg-ice-white/60 text-ocean-deep/75 hover:border-aqua-teal/45 hover:bg-ice-white hover:text-ocean-deep',
                          )}
                        >
                          {type.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 8. Required Quantity */}
                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Required Quantity
                  </label>
                  <input
                    id="enquiry-quantity"
                    name="quantity"
                    type="text"
                    value={formState.quantity}
                    onChange={(e) => handleFieldChange('quantity', e.target.value)}
                    placeholder="e.g. 50 cases or to be discussed"
                    className={cn(INPUT_BASE_CLASS, INPUT_NORMAL_CLASS)}
                  />
                </div>

                {/* 9. Delivery Location */}
                <div>
                  <label
                    htmlFor="enquiry-delivery-location"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Delivery Location
                  </label>
                  <input
                    id="enquiry-delivery-location"
                    name="deliveryLocation"
                    type="text"
                    value={formState.deliveryLocation}
                    onChange={(e) => handleFieldChange('deliveryLocation', e.target.value)}
                    placeholder="City, area, or venue location"
                    className={cn(INPUT_BASE_CLASS, INPUT_NORMAL_CLASS)}
                  />
                </div>

                {/* 10. Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ocean-deep/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Tell us about preferred dates, mixed bottle requests, or any questions..."
                    className={cn(INPUT_BASE_CLASS, 'resize-y', INPUT_NORMAL_CLASS)}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-ocean-deep/8 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs text-ocean-deep/75">
                  Clicking submit opens WhatsApp with your formatted enquiry.
                </p>
                <Button
                  type="submit"
                  variant="aqua"
                  size="lg"
                  rightIcon={Send}
                  className="w-full sm:w-auto"
                  data-testid="submit-enquiry-whatsapp"
                >
                  {CONTACT_SECTION.submitLabel}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  )
}
