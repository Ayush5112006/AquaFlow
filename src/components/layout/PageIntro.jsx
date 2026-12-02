import { ArrowLeft } from 'lucide-react'
import { Button } from '../ui/Button'
import { DisplayHeading, Eyebrow, Text } from '../ui/Typography'
import { Container } from './Container'
import { Section } from './Section'

/**
 * Shared starter header shell for secondary routes configured during project setup.
 */
export function PageIntro({
  eyebrow,
  title,
  description,
  badgeText,
  showEnquiryCta = true,
  children,
}) {
  return (
    <Section
      aria-labelledby="page-intro-heading"
      surface="hero"
      spacing="none"
      className="pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <DisplayHeading id="page-intro-heading" variant="h1" className="mt-5">
            {title}
          </DisplayHeading>
          <Text variant="lead" className="mt-5">
            {description}
          </Text>

          {badgeText && (
            <p className="mt-6 inline-flex rounded-full border border-aqua-teal/30 bg-ice-white px-4 py-1.5 font-mono text-xs font-medium text-ocean-deep">
              {badgeText}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" variant="secondary" size="md" leftIcon={ArrowLeft}>
              Back to Home
            </Button>
            {showEnquiryCta && (
              <Button to="/enquiry" variant="primary" size="md">
                Bulk Enquiry Desk
              </Button>
            )}
          </div>
        </div>

        {children && <div className="mt-12">{children}</div>}
      </Container>
    </Section>
  )
}
