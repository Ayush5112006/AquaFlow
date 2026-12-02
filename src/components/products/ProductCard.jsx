import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Eye,
  MessageCircle,
  Package,
} from 'lucide-react'
import { createWhatsAppEnquiryUrl } from '../../utils/whatsapp'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Heading, SpecText, Text } from '../ui/Typography'

/**
 * Premium bottled water product card with clickable detail opening,
 * studio aqua image stage, hover bottle lift, water ripple, and Quote / WhatsApp CTAs.
 */
export function ProductCard({ product, onViewDetails, onRequestQuote }) {
  const prefersReducedMotion = useReducedMotion()
  const whatsappHref = createWhatsAppEnquiryUrl(product)

  const handleOpenDetails = () => {
    onViewDetails?.(product)
  }

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleOpenDetails}
      data-testid={`product-card-${product.id}`}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-ocean-deep/8 bg-pure-white shadow-water-sm transition-all duration-300 hover:border-aqua-teal/35 hover:shadow-water-lg"
    >
      {/* Product Image Stage with Subtle Water Ripple & Light Sheen on Hover */}
      <div className="relative h-64 w-full overflow-hidden bg-gradient-to-b from-ice-white via-water-blue/35 to-pure-white sm:h-72">
        {/* Top Metadata Pills */}
        <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
          <Badge tone="ocean" className="font-mono text-xs shadow-water-sm">
            {product.size}
          </Badge>
          {product.supports3DPreview ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-aqua-teal/25 bg-pure-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ocean-deep/80 shadow-water-sm backdrop-blur-sm">
              <Box className="h-3 w-3 text-aqua-teal" strokeWidth={1.9} aria-hidden="true" />
              3D Ready
            </span>
          ) : (
            <span className="rounded-full border border-ocean-deep/10 bg-pure-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ocean-deep/70 shadow-water-sm backdrop-blur-sm">
              Editable Size
            </span>
          )}
        </div>

        {/* Studio Product Photograph with Smooth Zoom */}
        <img
          src={product.image}
          alt={`${product.name} (${product.size}) packaged drinking water bottle — ${product.packagingType}`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transform-none"
        />

        {/* Soft Bottom Integration Gradient into Card Content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-pure-white via-pure-white/40 to-transparent"
        />

        {/* Subtle Light Sheen Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-pure-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%] motion-reduce:hidden"
        />

        {/* Subtle Expanding Water Ripple Effect on Card Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center"
        >
          <span className="h-10 w-40 rounded-[100%] border border-aqua-teal/35 bg-fresh-mint/12 transition-all duration-700 ease-out group-hover:scale-125 group-hover:border-aqua-teal/55 group-hover:opacity-0" />
          <span className="absolute h-7 w-24 rounded-[100%] border border-pure-white/85 transition-all duration-500 delay-75 ease-out group-hover:scale-[1.45] group-hover:opacity-0" />
        </div>
      </div>

      {/* Product Copy & Specifications */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading level={3} className="text-ocean-deep transition-colors group-hover:text-aqua-teal">
          {product.name}
        </Heading>

        <Text variant="small" className="mt-2.5 flex-1">
          {product.shortDescription}
        </Text>

        {/* Packaging & Availability Info */}
        <div className="mt-5 space-y-2 rounded-2xl border border-ocean-deep/8 bg-ice-white/60 p-3.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-ocean-deep/70">
              <Package className="h-3.5 w-3.5 text-aqua-teal" aria-hidden="true" />
              Packaging
            </span>
            <SpecText className="text-xs font-semibold text-ocean-deep">
              {product.packagingType}
            </SpecText>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-ocean-deep/70">
              <CheckCircle2 className="h-3.5 w-3.5 text-aqua-teal" aria-hidden="true" />
              Status
            </span>
            <span className="text-right font-medium text-ocean-deep/85">
              {product.availability}
            </span>
          </div>
        </div>

        {/* Card Actions */}
        <div className="mt-6 flex flex-col gap-2.5">
          <Button
            type="button"
            variant="primary"
            size="md"
            fullWidth
            rightIcon={ArrowRight}
            onClick={(event) => {
              event.stopPropagation()
              onRequestQuote?.(product)
            }}
            data-testid={`quote-btn-${product.id}`}
          >
            {product.enquiryCta || 'Request Quote'}
          </Button>

          <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 min-[360px]:gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="w-full px-3"
              leftIcon={Eye}
              onClick={(event) => {
                event.stopPropagation()
                handleOpenDetails()
              }}
              data-testid={`details-btn-${product.id}`}
            >
              View Details
            </Button>

            <Button
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
              className="w-full px-3"
              leftIcon={MessageCircle}
              onClick={(event) => event.stopPropagation()}
              data-testid={`whatsapp-btn-${product.id}`}
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
