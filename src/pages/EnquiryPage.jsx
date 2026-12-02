import { useSearchParams } from 'react-router-dom'
import { PageIntro } from '../components/layout/PageIntro'
import { WaterTransition } from '../components/water'
import { CHANNEL_QUERY_MAP } from '../data/enquiry'
import { BulkEnquirySection, ContactSection } from '../sections/home'

export function EnquiryPage() {
  const [searchParams] = useSearchParams()
  const rawChannel = (searchParams.get('channel') || '').toLowerCase()
  const matchedEnquiryType = CHANNEL_QUERY_MAP[rawChannel]

  return (
    <>
      <PageIntro
        eyebrow="Route · /enquiry"
        title="Wholesale & Bulk Order Enquiry"
        description="Complete the enquiry form below to continue your supply or quotation request directly via WhatsApp."
        badgeText="Static Frontend · Enquiries continue via WhatsApp"
        showEnquiryCta={false}
      />
      <WaterTransition from="white" to="ice" variant="liquid" size="sm" showDroplets />
      <ContactSection defaultEnquiryType={matchedEnquiryType} />
      <WaterTransition from="ice" to="ocean" variant="ripple" size="lg" showRipple showBubbles />
      <BulkEnquirySection />
    </>
  )
}
