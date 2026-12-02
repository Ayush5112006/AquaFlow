import { motion, useReducedMotion } from 'framer-motion'
import { Droplets, HeartHandshake, Info, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Container } from '../../components/layout/Container'
import { Section } from '../../components/layout/Section'
import { Badge } from '../../components/ui/Badge'
import { Eyebrow, Heading, Text } from '../../components/ui/Typography'
import { FloatingDroplets, WaterSplash } from '../../components/water'
import {
  CONDENSATION_SHOWCASE,
  QUALITY_PILLARS,
  QUALITY_SECTION,
} from '../../data/quality'
import { gsap } from '../../utils/gsapConfig'

const ICON_MAP = {
  Droplets,
  ShieldCheck,
  Truck,
  HeartHandshake,
}

/**
 * Water quality & trust section featuring four core supply pillars
 * paired with a dedicated condensation & light-reflection photography panel.
 */
export function QualityTrustSection() {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-trust-visual]', {
        y: 26,
        opacity: 0,
        scale: 0.97,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-trust-visual]',
          start: 'top 84%',
          once: true,
        },
      })

      gsap.from('[data-trust-card]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-trust-grid]',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <Section
      id="quality"
      aria-labelledby="quality-heading"
      surface="ice"
      spacing="lg"
      className="scroll-mt-20"
    >
      {/* Soft atmospheric water lighting & minimal floating droplets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] h-96 w-96 rounded-full bg-water-blue/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] h-80 w-80 rounded-full bg-fresh-mint/25 blur-3xl"
      />
      <FloatingDroplets
        density="minimal"
        includeBubbles
        includeCondensation
        tone="light"
      />

      <Container className="relative z-10" ref={sectionRef}>
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow>{QUALITY_SECTION.eyebrow}</Eyebrow>
          </div>
          <Heading id="quality-heading" level={2} align="center" className="mt-4">
            {QUALITY_SECTION.title}
          </Heading>
          <Text variant="lead" align="center" className="mt-4">
            {QUALITY_SECTION.subtitle}
          </Text>
        </div>

        {/* Dedicated Condensation Photography + Four Trust Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Dedicated Visual Section: Bottle with Condensation & Light Reflections */}
          <div data-trust-visual className="relative lg:col-span-5">
            <WaterSplash
              variant="ambient"
              trigger="scroll"
              intensity="subtle"
              className="pointer-events-none absolute -top-10 -left-10 z-0 h-56 w-64 opacity-70"
            />

            <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[2rem] border border-ocean-deep/10 bg-pure-white shadow-water-lg">
              {/* Large Condensation Bottle Photograph Frame */}
              <div className="group relative aspect-[4/4.3] w-full overflow-hidden bg-gradient-to-b from-ice-white via-water-blue/35 to-pure-white">
                <img
                  src={CONDENSATION_SHOWCASE.image}
                  alt={CONDENSATION_SHOWCASE.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />

                {/* Subtle Animated Light Reflection Glint Across Bottle Surface */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{
                      duration: 6.5,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-pure-white/30 to-transparent"
                  />
                )}

                <div className="absolute top-4 left-4 z-10">
                  <Badge tone="glassLight" icon={Sparkles} className="bg-ocean-deep/75 text-pure-white border-pure-white/20">
                    {CONDENSATION_SHOWCASE.badge}
                  </Badge>
                </div>
              </div>

              {/* Caption & Supplier-Confirmed Editable Fields */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <Heading level={3} className="text-xl text-ocean-deep">
                    {CONDENSATION_SHOWCASE.title}
                  </Heading>
                  <Text variant="small" className="mt-2">
                    {CONDENSATION_SHOWCASE.description}
                  </Text>
                </div>

                <div className="mt-5 space-y-2.5 rounded-2xl border border-dashed border-aqua-teal/35 bg-ice-white/65 p-4">
                  {CONDENSATION_SHOWCASE.confirmPlaceholders.map((field) => (
                    <div key={field.label} className="text-xs">
                      <span className="block font-semibold text-ocean-deep">
                        {field.label}
                      </span>
                      <span className="text-ocean-deep/65">{field.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Four Elegant Icon Cards */}
          <div
            data-trust-grid
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
          >
            {QUALITY_PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon] || Droplets
              return (
                <article
                  key={pillar.id}
                  data-trust-card
                  data-testid={`trust-card-${pillar.id}`}
                  className="group flex flex-col justify-between rounded-[1.75rem] border border-ocean-deep/8 bg-pure-white/95 p-6 shadow-water-sm transition-all duration-300 hover:-translate-y-1 hover:border-aqua-teal/35 hover:shadow-water-md sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-teal/18 to-water-blue/80 text-ocean-deep ring-1 ring-aqua-teal/25 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-6 w-6 text-aqua-teal" aria-hidden="true" />
                      </span>
                      <span className="h-2 w-2 rounded-full bg-fresh-mint transition-colors group-hover:bg-aqua-teal" aria-hidden="true" />
                    </div>

                    <Heading level={3} className="mt-5 text-ocean-deep">
                      {pillar.title}
                    </Heading>

                    <Text variant="small" className="mt-2.5">
                      {pillar.description}
                    </Text>
                  </div>

                  {/* Transparent Editable Placeholder Note */}
                  <div className="mt-5 flex items-start gap-2 rounded-xl border border-dashed border-ocean-deep/15 bg-ice-white/55 px-3 py-2.5 text-[11px] leading-relaxed text-ocean-deep/70">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua-teal" aria-hidden="true" />
                    <span>{pillar.editableNote}</span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
