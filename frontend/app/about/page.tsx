import { AboutHero } from "@/src/components/about/AboutHero";
import { StorySection } from "@/src/components/about/StorySection";
import { MissionSection } from "@/src/components/about/MissionSection";
import { VisionSection } from "@/src/components/about/VisionSection";
import { BhumiValues } from "@/src/components/about/BhumiValues";
import { LeadershipSection } from "@/src/components/about/LeadershipSection";
import { BhumiCareSection } from "@/src/components/about/BhumiCareSection";
import { AboutPolicies } from "@/src/components/about/AboutPolicies";

export const metadata = {
  title: "About Bhumi",
  description: "Learn about Bhumi's mission, journey, leadership, and impact. Discover how Bhumi empowers communities through volunteering, education, and social initiatives across India.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-black">
      <AboutHero />
      <StorySection />
      <MissionSection />
      <VisionSection />
      <BhumiValues />
      <LeadershipSection />
      <BhumiCareSection />
      <AboutPolicies />
    </div>
  );
}
