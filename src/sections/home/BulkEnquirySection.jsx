import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Network,
  SlidersHorizontal,
  Store,
  Warehouse,
} from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../../components/layout/Container'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import {
  BULK_ENQUIRY_FEATURES,
  BULK_ENQUIRY_SECTION,
  getEnabledBulkFeatures,
} from '../../data/bulkEnquiry'
import { gsap } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'

const FEATURE_ICON_MAP = {
  Warehouse,
  Store,
  Network,
  Building2,
  CalendarCheck2,
  SlidersHorizontal,
}

/**
 * Deep-ocean bulk-order and wholesale enquiry showcase with animated floating
 * bottle entrance, concentric water ripples, editable enquiry channels, and CTA scroll.
 */
export function BulkEnquirySection({
  section = BULK_ENQUIRY_SECTION,
  features = BULK_ENQUIRY_FEATURES,
}) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const enabledFeatures = useMemo(
    () => getEnabledBulkFeatures(features),
    [features],
  )

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-bulk-bottle]', {
        y: 34,
        scale: 0.94,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-bulk-bottle]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-bulk-content]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-bulk-copy]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-bulk-feature]', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-bulk-features]',
          start: 'top 86%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleRequestBulkPricing = (event) => {
    event.preventDefault()
    if (pathname === '/') {
      scrollToSection('contact', { offset: 76 })
      window.history.replaceState(null, '', '/#contact')
      return
    }
    navigate('/#contact')
  }

  return (
    <Section
      id="bulk-enquiry"
      aria-labelledby="bulk-enquiry-heading"
      surface="ocean"
      spacing="lg"
      className="scroll-mt-20"
    >
      {/* Aqua Highlights & Ambient Floating Droplets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] h-96 w-96 rounded-full bg-aqua-teal/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[10%] h-80 w-80 rounded-full bg-fresh-mint/14 blur-3xl"
      />
      <FloatingDroplets
        density="balanced"
        includeBubbles
        includeCondensation
        tone="dark"
      />

      <Container size="wide" className="relative z-10" ref={sectionRef}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Large Floating Bottle Visual with Water Ripple Animation */}
          <div
            data-bulk-bottle
            className="relative flex flex-col items-center justify-center lg:col-span-5"
          >
            <div className="glass-ocean-card relative flex w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-[1.75rem] p-4 sm:rounded-[2.25rem] sm:p-7">
              <div className="mb-4 self-start">
                <Badge tone="glassLight" dot>
                  {section.visual.badge}
                </Badge>
              </div>

              {/* Studio Ocean Bottle Frame with Floating Motion & Concentric Ripples */}
              <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[1.75rem] border border-fresh-mint/20 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.45)]">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.025, 1], y: [0, -4, 0] }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="w-full"
                >
                  <img
                    src={section.visual.src}
                    alt={section.visual.alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover object-center"
                  />
                </motion.div>

                {/* Subtle Specular Sheen & Ripples Overlay */}
                <span
                  aria-hidden="true"
                  className="animate-ripple-pulse pointer-events-none absolute bottom-5 left-1/2 h-14 w-60 -translate-x-1/2 rounded-[100%] border border-fresh-mint/45"
                />
                <span
                  aria-hidden="true"
                  className="animate-ripple-pulse pointer-events-none absolute bottom-7 left-1/2 h-10 w-40 -translate-x-1/2 rounded-[100%] border border-water-blue/50"
                  style={{ animationDelay: '1.4s' }}
                />

                <WaterSplash
                  variant="crown"
                  trigger="scroll"
                  intensity="subtle"
                  tone="dark"
                  className="pointer-events-none absolute -bottom-6 left-1/2 z-10 h-32 w-[105%] -translate-x-1/2 opacity-55"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Premium Typography, 6 Editable Enquiry Features & Large CTA */}
          <div data-bulk-copy className="lg:col-span-7">
            <div data-bulk-content>
              <Eyebrow tone="mint">{section.eyebrow}</Eyebrow>
            </div>

            <Heading
              id="bulk-enquiry-heading"
              data-bulk-content
              level={2}
              tone="light"
              className="mt-4 text-2xl min-[375px]:text-3xl sm:text-5xl"
            >
              Need Bottled Water{' '}
              <span className="text-gradient-mint">in Bulk?</span>
            </Heading>

            <Text
              data-bulk-content
              variant="lead"
              tone="lightMuted"
              className="mt-4 max-w-2xl"
            >
              {section.subtitle}
            </Text>

            {/* Six Editable Bulk Enquiry Feature Cards */}
            {enabledFeatures.length > 0 && (
              <div
                data-bulk-features
                className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                {enabledFeatures.map((feature) => {
                  const Icon = FEATURE_ICON_MAP[feature.icon] || Warehouse
                  return (
                    <div
                      key={feature.id}
                      data-bulk-feature
                      data-testid={`bulk-feature-${feature.id}`}
                      className="flex items-start gap-3.5 rounded-2xl border border-pure-white/12 bg-pure-white/6 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-fresh-mint/40 hover:bg-pure-white/10"
                    >
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-aqua-teal/20 text-fresh-mint ring-1 ring-fresh-mint/30">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-pure-white sm:text-base">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ice-white/75">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Large Enquiry CTA & Helper Copy */}
            <div
              data-bulk-content
              className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Button
                href="#contact"
                onClick={handleRequestBulkPricing}
                variant="mint"
                size="xl"
                rightIcon={ArrowRight}
                data-testid="bulk-cta-pricing"
              >
                {section.ctaLabel}
              </Button>

              <p className="max-w-sm text-xs leading-relaxed text-ice-white/70">
                {section.helperNote}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
