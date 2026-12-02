import {
  ArrowRight,
  Boxes,
  Building2,
  Droplets,
  HeartHandshake,
  Info,
  Truck,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Container } from '../../components/layout/Container'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_SECTION,
  getCompanyProfileFields,
} from '../../data/about'
import { BRAND } from '../../data/brand'
import { gsap } from '../../utils/gsapConfig'
import { scrollToSection } from '../../utils/scroll'

const HIGHLIGHT_ICON_MAP = {
  Droplets,
  Truck,
  HeartHandshake,
  Boxes,
}

/**
 * Split-layout About Us section on a light Aqua background featuring
 * centralized company naming, editable profile placeholders, droplet animations,
 * and smooth GSAP scroll reveals.
 */
export function AboutSection({ brand = BRAND }) {
  const sectionRef = useRef(null)
  const profileFields = getCompanyProfileFields(brand)

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-about-media]', {
        x: -24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about-media]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-about-text]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about-copy]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-about-pillar]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about-pillars]',
          start: 'top 85%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleScrollTo = (event, targetId) => {
    event.preventDefault()
    scrollToSection(targetId, { offset: 76 })
    window.history.replaceState(null, '', `/#${targetId}`)
  }

  return (
    <Section
      id="about"
      aria-labelledby="about-heading"
      surface="water"
      spacing="lg"
      className="scroll-mt-20"
    >
      {/* Subtle Fresh Mint & Ice White ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-96 w-96 rounded-full bg-fresh-mint/32 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[6%] h-80 w-80 rounded-full bg-ice-white/85 blur-3xl"
      />
      <FloatingDroplets
        density="balanced"
        includeBubbles
        includeCondensation
        tone="light"
      />

      <Container size="wide" className="relative z-10" ref={sectionRef}>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Company Visual + Editable Company Profile Placeholders */}
          <div data-about-media className="relative lg:col-span-5">
            <WaterSplash
              variant="ambient"
              trigger="scroll"
              intensity="subtle"
              className="pointer-events-none absolute -top-10 -left-10 z-0 h-56 w-64 opacity-75"
            />

            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-ocean-deep/10 bg-pure-white/95 p-4 shadow-water-lg sm:p-5">
              <div className="group relative overflow-hidden rounded-[1.5rem]">
                <img
                  src={ABOUT_SECTION.image.src}
                  alt={ABOUT_SECTION.image.alt}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none sm:aspect-[4/3]"
                />
                <div className="absolute top-3.5 left-3.5">
                  <Badge
                    tone="glassLight"
                    icon={Building2}
                    className="border-pure-white/25 bg-ocean-deep/80 text-pure-white"
                  >
                    {ABOUT_SECTION.image.badge}
                  </Badge>
                </div>
              </div>

              {/* Editable Placeholders Block */}
              <div
                data-testid="about-editable-profile"
                className="mt-5 rounded-[1.5rem] border border-dashed border-aqua-teal/40 bg-ice-white/75 p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#007A74]">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Editable Company Details</span>
                </div>

                <dl className="space-y-2.5 text-xs">
                  {profileFields.map((field) => (
                    <div
                      key={field.id}
                      className="border-b border-ocean-deep/8 pb-2 last:border-none last:pb-0"
                    >
                      <dt className="font-semibold text-ocean-deep">
                        {field.label}
                      </dt>
                      <dd className="mt-0.5 text-ocean-deep/80">
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right Side: Large Typography, Introduction & Core Focus Pillars */}
          <div data-about-copy className="lg:col-span-7">
            <div data-about-text>
              <Eyebrow>{ABOUT_SECTION.eyebrow}</Eyebrow>
            </div>

            <Heading
              id="about-heading"
              data-about-text
              level={2}
              className="mt-4 text-2xl min-[375px]:text-3xl sm:text-5xl"
            >
              Delivering Refreshment{' '}
              <span className="text-gradient-aqua">with Reliability</span>
            </Heading>

            <Text data-about-text variant="lead" className="mt-5 max-w-2xl">
              <strong className="font-semibold text-ocean-deep">{brand.name}</strong>{' '}
              is a drinking water bottle supply business dedicated to clean
              packaged water presentation, organized distribution, and dependable
              support for retail, corporate, and bulk buyers.
            </Text>

            {/* Four Structured Focus Pillars */}
            <div
              data-about-pillars
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = HIGHLIGHT_ICON_MAP[item.icon] || Droplets
                return (
                  <article
                    key={item.id}
                    data-about-pillar
                    data-testid={`about-pillar-${item.id}`}
                    className="group rounded-[1.5rem] border border-ocean-deep/8 bg-pure-white/90 p-5 shadow-water-sm transition-all duration-300 hover:-translate-y-1 hover:border-aqua-teal/35 hover:shadow-water-md sm:p-6"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-teal/18 to-ice-white text-aqua-teal ring-1 ring-aqua-teal/25 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <Heading level={3} className="mt-4 text-lg text-ocean-deep">
                      {item.title}
                    </Heading>

                    <Text variant="small" className="mt-2">
                      {item.description}
                    </Text>
                  </article>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div data-about-text className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href="#products"
                onClick={(event) => handleScrollTo(event, 'products')}
                variant="primary"
                size="lg"
                rightIcon={ArrowRight}
              >
                Explore Products
              </Button>
              <Button
                href="#contact"
                onClick={(event) => handleScrollTo(event, 'contact')}
                variant="secondary"
                size="lg"
              >
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
