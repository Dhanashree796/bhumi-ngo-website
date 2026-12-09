import { ClubsHero } from "@/src/components/clubs/ClubsHero";
import { StatsSection } from "@/src/components/clubs/StatsSection";
import { ProgramsSection } from "@/src/components/clubs/ProgramsSection";
import { CollegeClubsSection } from "@/src/components/clubs/CollegeClubsSection";
import { ClubsIllustrationSection } from "@/src/components/clubs/ClubsIllustrationSection";
import { TestimonialSection } from "@/src/components/clubs/TestimonialSection";
import { ClubsFinalCTA } from "@/src/components/clubs/ClubsFinalCTA";

export const metadata = {
  title: "Bhumi Clubs - Youth-Led Volunteering Groups in India",
  description:
    "Join a Bhumi Club - youth-led volunteering groups across India that teach children, run clean-ups and drive climate and civic action in their communities.",
};

export default function ClubsPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <ClubsHero />
      <StatsSection />
      <ProgramsSection />
      <CollegeClubsSection />
      <ClubsIllustrationSection />
      <TestimonialSection />
      <ClubsFinalCTA />
    </div>
  );
}
