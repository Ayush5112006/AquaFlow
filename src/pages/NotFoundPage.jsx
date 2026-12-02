import { PageIntro } from '../components/layout/PageIntro'
import { BRAND } from '../data/brand'

export function NotFoundPage() {
  return (
    <PageIntro
      eyebrow="404 · Route Not Found"
      title="This channel ran dry."
      description={`The page you requested does not exist on the ${BRAND.name} Pure Water site. Return to the main showcase or start a bulk enquiry below.`}
      badgeText="Status 404"
    />
  )
}
