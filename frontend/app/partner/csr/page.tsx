import { PartnerHero } from "@/src/components/partner/PartnerHero";
import { PartnerImpactSection } from "@/src/components/partner/PartnerImpactSection";
import { TrustedOrganisationsSection } from "@/src/components/partner/TrustedOrganisationsSection";
import { WhoWeAreSection } from "@/src/components/partner/WhoWeAreSection";
import { CorporateVolunteeringSection } from "@/src/components/partner/CorporateVolunteeringSection";
import { WhyPartnerSection } from "@/src/components/partner/WhyPartnerSection";
import { PartnerFinalCTA } from "@/src/components/partner/PartnerFinalCTA";

export const metadata = {
  title: "Partner with Bhumi — CSR & Social Impact Partnerships in India",
  description:
    "Collaborate with Bhumi to build meaningful social impact. Explore CSR partnerships, corporate volunteering opportunities, and initiatives that empower communities.",
};

export default function PartnerPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <main className="flex-1">
        <PartnerHero />
        <PartnerImpactSection />
        <TrustedOrganisationsSection />
        <WhoWeAreSection />
        <CorporateVolunteeringSection />
        <WhyPartnerSection />
        <PartnerFinalCTA />
      </main>
    </div>
  );
}
