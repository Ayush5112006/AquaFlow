import { PageIntro } from '../components/layout/PageIntro'
import { SupplySection } from '../sections/home'

export function SupplyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Route · /supply"
        title="Supply & Distribution Overview"
        description="Explore editable supply channels for retail, wholesale, commercial workspaces, events, and distribution partnerships."
        badgeText="Configurable Channels · No unverified claims"
      />
      <SupplySection />
    </>
  )
}
