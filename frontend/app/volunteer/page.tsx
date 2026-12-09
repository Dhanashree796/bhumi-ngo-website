import { VolunteerHero } from "@/src/components/volunteer/VolunteerHero";
import { WhyVolunteerSection } from "@/src/components/volunteer/WhyVolunteerSection";
import { WhyChooseUsSection } from "@/src/components/volunteer/WhyChooseUsSection";
import { BenefitsSection } from "@/src/components/volunteer/BenefitsSection";
import { VolunteerJourneySection } from "@/src/components/volunteer/VolunteerJourneySection";
import { VolunteerStoriesSection } from "@/src/components/volunteer/VolunteerStoriesSection";
import { VolunteerFinalCTA } from "@/src/components/volunteer/VolunteerFinalCTA";

export const metadata = {
  title: "Volunteer with Bhumi",
  description: "Become a Bhumi volunteer and join thousands of young changemakers creating impact through education, environment, community welfare, and social initiatives across India.",
};

export default function VolunteerPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <VolunteerHero />
      <WhyVolunteerSection />
      <WhyChooseUsSection />
      <BenefitsSection />
      <VolunteerJourneySection />
      <VolunteerStoriesSection />
      <VolunteerFinalCTA />
    </div>
  );
}
