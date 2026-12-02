import {
  ArrowUpRight,
  Droplets,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../../data/navigation'
import { getConfiguredProducts } from '../../data/products'
import { SITE_CONFIG, toMailtoHref, toTelHref } from '../../data/siteConfig'
import { getConfirmedSupplyCategories } from '../../data/supply'
import { scrollToSection } from '../../utils/scroll'
import { createWhatsAppEnquiryUrl } from '../../utils/whatsapp'
import { BrandMark } from '../ui/BrandMark'
import { Button } from '../ui/Button'
import { Text } from '../ui/Typography'
import { Container } from './Container'

const CURRENT_YEAR = new Date().getFullYear()

function SocialGlyph({ id }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }
  return <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
}

/**
 * Deep Ocean footer featuring the final CTA ("Ready to Stay Refreshed?"),
 * quick navigation, dynamic configured product & supply links, working
 * dialer/email/WhatsApp links, social profiles, and centralized config support.
 */
export function Footer({ config = SITE_CONFIG }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const configuredProducts = getConfiguredProducts()
  const confirmedSupply = getConfirmedSupplyCategories()
  const enabledSocials = (config.socialLinks || []).filter((item) => item.enabled !== false)

  const whatsappHref = createWhatsAppEnquiryUrl(null, config.contact.whatsappNumber)
  const telHref = toTelHref(config.contact.phoneNumber)
  const mailtoHref = toMailtoHref(config.contact.email)

  const handleSectionNavigation = (event, sectionId) => {
    event.preventDefault()
    if (pathname === '/') {
      scrollToSection(sectionId, { offset: 76 })
      const nextUrl = sectionId === 'home' ? '/' : `/#${sectionId}`
      window.history.replaceState(null, '', nextUrl)
      return
    }
    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`)
  }

  return (
    <footer className="relative overflow-hidden bg-ocean-gradient text-pure-white">
      {/* Subtle Aqua & Mint Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-aqua-teal/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-8 h-80 w-80 rounded-full bg-fresh-mint/12 blur-3xl"
      />

      <Container className="relative z-10 pt-16 pb-24 sm:pt-20 md:pb-14">
        {/* Final CTA Banner */}
        <div className="flex flex-col justify-between gap-7 border-b border-pure-white/14 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fresh-mint/25 bg-pure-white/8 px-3.5 py-1 text-xs font-semibold text-fresh-mint">
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bottled Water Supply &amp; Bulk Enquiries</span>
            </div>
            <h2 className="type-h2 text-pure-white">
              {config.footer.ctaTitle}
            </h2>
            <Text variant="lead" tone="lightMuted" className="mt-3 max-w-xl">
              {config.footer.ctaSubtitle}
            </Text>
          </div>

          <div className="flex flex-wrap gap-3.5">
            <Button
              href="/#contact"
              onClick={(event) => handleSectionNavigation(event, 'contact')}
              variant="mint"
              size="lg"
              rightIcon={ArrowUpRight}
              data-testid="footer-cta-quote"
            >
              {config.footer.quoteCtaLabel}
            </Button>

            <Button
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
              size="lg"
              leftIcon={MessageCircle}
              data-testid="footer-cta-whatsapp"
            >
              {config.footer.whatsappCtaLabel}
            </Button>
          </div>
        </div>

        {/* Main 5-Zone Responsive Footer Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* 1. Brand Logo, Company Description & Social Links */}
          <div className="sm:col-span-2 lg:col-span-3">
            <BrandMark
              name={config.brandName}
              tone="light"
              showSubtitle
              to="/"
              onClick={(event) => handleSectionNavigation(event, 'home')}
            />
            <Text variant="small" tone="lightMuted" className="mt-5 max-w-sm">
              {config.companyDescription}
            </Text>

            {/* Social Media Links */}
            {enabledSocials.length > 0 && (
              <div className="mt-6">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-fresh-mint/80">
                  Connect
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {enabledSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${config.brandName} on ${social.label}`}
                      data-testid={`footer-social-${social.id}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pure-white/15 bg-pure-white/6 text-ice-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-fresh-mint/50 hover:bg-aqua-teal hover:text-pure-white"
                    >
                      <SocialGlyph id={social.id} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 2. Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-fresh-mint">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.to}
                    onClick={(event) => handleSectionNavigation(event, link.sectionId)}
                    className="inline-flex items-center text-sm text-ice-white/80 transition-colors hover:text-fresh-mint"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Product Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-fresh-mint">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {configuredProducts.map((product) => (
                <li key={product.id}>
                  <a
                    href="/#products"
                    onClick={(event) => handleSectionNavigation(event, 'products')}
                    className="inline-flex items-baseline gap-1.5 text-sm text-ice-white/80 transition-colors hover:text-fresh-mint"
                  >
                    <span>{product.name}</span>
                    <span className="font-mono text-[11px] text-fresh-mint/75">
                      {product.size}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Supply Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-fresh-mint">
              Supply Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {confirmedSupply.map((service) => (
                <li key={service.id}>
                  <a
                    href="/#supply"
                    onClick={(event) => handleSectionNavigation(event, 'supply')}
                    className="inline-flex items-center text-sm text-ice-white/80 transition-colors hover:text-fresh-mint"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Centralized Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-fresh-mint">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ice-white/85">
              <li>
                <a
                  href={telHref}
                  data-testid="footer-phone-link"
                  className="group flex items-start gap-2.5 transition-colors hover:text-fresh-mint"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal group-hover:text-fresh-mint" aria-hidden="true" />
                  <span>{config.contact.phoneNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={mailtoHref}
                  data-testid="footer-email-link"
                  className="group flex items-start gap-2.5 break-all transition-colors hover:text-fresh-mint"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal group-hover:text-fresh-mint" aria-hidden="true" />
                  <span>{config.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-aqua-teal" aria-hidden="true" />
                <span className="text-ice-white/80">{config.contact.address}</span>
              </li>
              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-whatsapp-link"
                  className="inline-flex items-center gap-2 rounded-full border border-fresh-mint/30 bg-pure-white/8 px-3.5 py-1.5 text-xs font-semibold text-fresh-mint transition-colors hover:bg-aqua-teal hover:text-pure-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{config.whatsapp.tooltipText}</span>
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-ice-white/75">
              {config.contact.hoursPlaceholder}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col justify-between gap-4 border-t border-pure-white/12 pt-8 text-xs text-ice-white/75 sm:flex-row sm:items-center">
          <p data-testid="footer-copyright">
            © {CURRENT_YEAR} {config.brandName}. All rights reserved.
          </p>
          <p className="text-ice-white/75">
            {config.footer.copyrightNote}
          </p>
        </div>
      </Container>
    </footer>
  )
}
