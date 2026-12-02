import {
  ArrowRight,
  Boxes,
  Building2,
  CalendarCheck2,
  Info,
  Network,
  Store,
  Warehouse,
} from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { Section } from '../../components/layout/Section'
import { DeliveryRouteLine } from '../../components/supply'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import {
  getConfirmedSupplyCategories,
  SUPPLY_BOTTLE_VISUALS,
  SUPPLY_CATEGORIES,
  SUPPLY_SECTION,
} from '../../data/supply'
import { gsap } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'

const CATEGORY_ICON_MAP = {
  Store,
  Warehouse,
  Boxes,
  Building2,
  CalendarCheck2,
  Network,
}

/**
 * Water bottle supply & distribution section in an Aqua & Deep Ocean theme,
 * featuring distribution photography, animated delivery route line, bottle visuals,
 * and configurable supply category cards.
 */
export function SupplySection({ categories = SUPPLY_CATEGORIES }) {
  const sectionRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const confirmedCategories = useMemo(
    () => getConfirmedSupplyCategories(categories),
    [categories],
  )

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-supply-visual]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-supply-visual]',
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('[data-supply-card]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-supply-grid]',
          start: 'top 85%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleDiscussSupply = (event) => {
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
      id="supply"
      aria-labelledby="supply-heading"
      surface="ocean"
      spacing="lg"
      className="scroll-mt-20"
    >
      {/* Subtle ocean glow & floating aqua accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-28 h-[28rem] w-[28rem] rounded-full bg-aqua-teal/18 blur-3xl"
      />
      <FloatingDroplets
        density="minimal"
        includeBubbles
        includeCondensation
        tone="dark"
      />

      <Container className="relative z-10" ref={sectionRef}>
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow tone="mint">{SUPPLY_SECTION.eyebrow}</Eyebrow>
          </div>
          <Heading id="supply-heading" level={2} tone="light" align="center" className="mt-4">
            {SUPPLY_SECTION.title}
          </Heading>
          <Text variant="lead" tone="lightMuted" align="center" className="mt-4">
            {SUPPLY_SECTION.subtitle}
          </Text>
        </div>

        {/* Distribution Photography + Bottle Visuals + Animated Delivery Route */}
        <div
          data-supply-visual
          className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
        >
          {/* Left: Distribution Photography & Water Bottle Formats Strip */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-pure-white/14 bg-pure-white/6 p-4 backdrop-blur-md sm:p-6 lg:col-span-7">
            <div className="group relative overflow-hidden rounded-[1.5rem] border border-pure-white/12">
              <img
                src={SUPPLY_SECTION.distributionPhoto.src}
                alt={SUPPLY_SECTION.distributionPhoto.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-deep/75 via-ocean-deep/10 to-transparent"
              />
              <div className="absolute top-4 left-4">
                <Badge tone="glassLight" dot>
                  {SUPPLY_SECTION.distributionPhoto.badge}
                </Badge>
              </div>
              <div className="absolute inset-x-5 bottom-4">
                <p className="font-display text-base font-semibold text-pure-white sm:text-lg">
                  Packaged Water Staging for Retail, Commercial &amp; Bulk Dispatch
                </p>
              </div>
            </div>

            {/* Water Bottle Visuals Strip */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 sm:gap-4">
              {SUPPLY_BOTTLE_VISUALS.map((bottle) => (
                <div
                  key={bottle.id}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-pure-white/12 bg-pure-white/8 px-2.5 py-3 text-center transition-colors hover:border-fresh-mint/40 hover:bg-pure-white/12 sm:flex-row sm:gap-3 sm:px-4 sm:text-left"
                >
                  <img
                    src={bottle.src}
                    alt={`${bottle.label} water bottle format`}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-xl border border-pure-white/20 object-cover object-center shadow-water-sm sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-semibold uppercase tracking-wider text-fresh-mint/85 sm:text-[10px]">
                      Format
                    </span>
                    <span className="block font-display text-xs font-semibold text-pure-white sm:text-sm">
                      {bottle.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Animated Delivery Route Panel & Primary CTA */}
          <div className="glass-ocean-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:col-span-5">
            <WaterSplash
              variant="ribbon"
              trigger="scroll"
              intensity="subtle"
              tone="dark"
              className="pointer-events-none absolute -top-10 -right-12 z-0 h-52 w-60 opacity-45"
            />

            <div className="relative z-10">
              <Eyebrow tone="mint">Delivery Flow</Eyebrow>
              <Heading level={3} tone="light" className="mt-3">
                Coordinated Supply Route
              </Heading>
              <Text variant="small" tone="lightMuted" className="mt-2">
                Editable fulfillment flow aligned around confirmed schedules, packaging preferences, and order volumes.
              </Text>

              <div className="mt-7">
                <DeliveryRouteLine />
              </div>
            </div>

            <div className="relative z-10 mt-8 border-t border-pure-white/12 pt-6">
              <Button
                href="#contact"
                onClick={handleDiscussSupply}
                variant="mint"
                size="lg"
                fullWidth
                rightIcon={ArrowRight}
                data-testid="supply-cta-discuss"
              >
                {SUPPLY_SECTION.ctaLabel}
              </Button>
            </div>
          </div>
        </div>

        {/* Six Editable Supply Category Cards */}
        {confirmedCategories.length > 0 && (
          <Grid cols={3} gap="md" className="mt-12" data-supply-grid>
            {confirmedCategories.map((category) => {
              const Icon = CATEGORY_ICON_MAP[category.icon] || Boxes
              return (
                <article
                  key={category.id}
                  data-supply-card
                  data-testid={`supply-card-${category.id}`}
                  className="glass-ocean-card group flex flex-col justify-between rounded-[1.75rem] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-fresh-mint/40 hover:bg-pure-white/12 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aqua-teal/20 text-fresh-mint ring-1 ring-fresh-mint/30 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-pure-white/15 bg-pure-white/6 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ice-white/70">
                        {category.tag}
                      </span>
                    </div>

                    <Heading level={3} tone="light" className="mt-5 text-xl">
                      {category.title}
                    </Heading>

                    <Text variant="small" tone="lightMuted" className="mt-2.5">
                      {category.description}
                    </Text>
                  </div>

                  <div className="mt-5 flex items-start gap-2 rounded-xl border border-dashed border-fresh-mint/25 bg-pure-white/5 px-3 py-2.5 text-[11px] leading-relaxed text-ice-white/75">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fresh-mint" aria-hidden="true" />
                    <span>{category.editableNote}</span>
                  </div>
                </article>
              )
            })}
          </Grid>
        )}
      </Container>
    </Section>
  )
}
