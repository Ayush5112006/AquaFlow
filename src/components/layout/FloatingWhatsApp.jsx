import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '../../data/siteConfig'
import { cn } from '../../utils/cn'
import { createWhatsAppEnquiryUrl } from '../../utils/whatsapp'

/**
 * Fixed bottom-right floating WhatsApp action button with aqua styling,
 * subtle ripple ring, hover tooltip, and configurable `siteConfig.js` number.
 */
export function FloatingWhatsApp({
  phoneNumber = SITE_CONFIG.contact.whatsappNumber,
  message = SITE_CONFIG.whatsapp.defaultMessage,
  tooltip = SITE_CONFIG.whatsapp.tooltipText,
  className,
}) {
  const prefersReducedMotion = useReducedMotion()

  const cleanNumber = String(phoneNumber || '').replace(/[^\d]/g, '')
  const href = message
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    : createWhatsAppEnquiryUrl(null, phoneNumber)

  return (
    <div
      className={cn(
        'group fixed right-4 bottom-20 z-40 flex items-center gap-3 sm:right-6 md:bottom-6',
        className,
      )}
    >
      {/* Desktop Hover / Focus Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none relative hidden translate-x-2 items-center gap-2 rounded-full bg-ocean-deep px-4 py-2 text-xs font-semibold whitespace-nowrap text-pure-white opacity-0 shadow-water-md ring-1 ring-fresh-mint/25 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 md:inline-flex"
      >
        <span className="h-2 w-2 rounded-full bg-fresh-mint" aria-hidden="true" />
        <span>{tooltip}</span>
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rotate-45 bg-ocean-deep"
        />
      </span>

      {/* Floating Aqua WhatsApp Button */}
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tooltip}
        data-testid="floating-whatsapp-button"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        className="relative inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#00857F] to-[#056368] text-pure-white shadow-aqua-glow ring-2 ring-fresh-mint/65 transition-shadow duration-300 hover:shadow-water-lg focus-visible:outline-ocean-deep"
      >
        {/* Subtle Water Halo Pulse */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="animate-ripple-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-fresh-mint/60"
          />
        )}

        {/* Specular Hover Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-pure-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />

        <MessageCircle className="relative z-10 h-6 w-6" aria-hidden="true" />
      </motion.a>
    </div>
  )
}
