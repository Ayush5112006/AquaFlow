import { ArrowRight, MessageCircle } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SITE_CONFIG } from '../../data/siteConfig'
import { scrollToSection } from '../../utils/scroll'
import { createWhatsAppEnquiryUrl } from '../../utils/whatsapp'

/**
 * Sticky bottom quick-enquiry bar rendered strictly on mobile viewports (< md).
 * Gives instant one-tap access to the enquiry form and pre-filled WhatsApp chat.
 */
export function MobileQuickEnquiry({
  phoneNumber = SITE_CONFIG.contact.whatsappNumber,
  label = SITE_CONFIG.quickContact.mobileCtaLabel,
  subLabel = SITE_CONFIG.quickContact.mobileSubLabel,
}) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const whatsappHref = createWhatsAppEnquiryUrl(null, phoneNumber)

  const handleQuickEnquiry = (event) => {
    event.preventDefault()
    if (pathname === '/') {
      scrollToSection('contact', { offset: 72 })
      window.history.replaceState(null, '', '/#contact')
      return
    }
    navigate('/#contact')
  }

  return (
    <div
      data-testid="mobile-quick-enquiry"
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="flex items-center justify-between gap-2 rounded-full border border-ocean-deep/12 bg-pure-white/95 py-1.5 pr-1.5 pl-3 shadow-water-lg backdrop-blur-xl min-[360px]:pl-4">
        <div className="min-w-0">
          <span className="block truncate font-display text-xs font-bold text-ocean-deep">
            {SITE_CONFIG.brandName} Supply
          </span>
          <span className="block truncate text-[10px] font-medium text-ocean-deep/75">
            {subLabel}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={SITE_CONFIG.whatsapp.tooltipText}
            data-testid="mobile-bar-whatsapp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#007A74]/30 bg-ice-white text-[#007A74] transition-colors hover:bg-[#007B75] hover:text-pure-white"
          >
            <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
          </a>

          <a
            href="/#contact"
            onClick={handleQuickEnquiry}
            data-testid="mobile-bar-enquiry"
            className="inline-flex h-10 items-center gap-1 rounded-full bg-ocean-deep px-3 font-display text-xs font-semibold text-pure-white shadow-water-sm transition-colors hover:bg-[#084B59] min-[360px]:gap-1.5 min-[360px]:px-4"
          >
            <span>{label}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
