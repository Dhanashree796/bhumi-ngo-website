import { HeroSection } from "@/src/components/home/HeroSection";
import { ChallengeSection } from "@/src/components/home/ChallengeSection";
import { WhatWeDoSection } from "@/src/components/home/WhatWeDoSection";
import { ImpactStoriesSection } from "@/src/components/home/ImpactStoriesSection";
import { HumansOfBhumiSection } from "@/src/components/home/HumansOfBhumiSection";
import { SmileCTASection } from "@/src/components/home/SmileCTASection";
import { JoinMovementSection } from "@/src/components/home/JoinMovementSection";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <HeroSection />
      <ChallengeSection />
      <WhatWeDoSection />
      <ImpactStoriesSection />
      <HumansOfBhumiSection />
      <SmileCTASection />
      <JoinMovementSection />
    </div>
  );
}
