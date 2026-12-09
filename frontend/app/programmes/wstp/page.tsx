import { WSTPHero } from "@/src/components/wstp/WSTPHero";
import { ConnectedApproachSection } from "@/src/components/wstp/ConnectedApproachSection";
import { FellowshipSection } from "@/src/components/wstp/FellowshipSection";
import { STEMSection } from "@/src/components/wstp/STEMSection";
import { IgniteSection } from "@/src/components/wstp/IgniteSection";
import { BringSmilesSection } from "@/src/components/wstp/BringSmilesSection";
import { StoriesOfChangeSection } from "@/src/components/wstp/StoriesOfChangeSection";
import { WSTPFinalCTA } from "@/src/components/wstp/WSTPFinalCTA";

export const metadata = {
  title: "Whole School Transformation Programme | Bhumi",
  description:
    "Bhumi's Whole School Transformation programme partners with government schools in India to improve learning, school leadership and life skills so every child can go further.",
};

export default function WSTPPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <WSTPHero />
      <ConnectedApproachSection />
      <FellowshipSection />
      <STEMSection />
      <IgniteSection />
      <BringSmilesSection />
      <StoriesOfChangeSection />
      <WSTPFinalCTA />
    </div>
  );
}
