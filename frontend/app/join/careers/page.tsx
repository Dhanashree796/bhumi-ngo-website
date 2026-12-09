import { Metadata } from "next";
import { CareersHero } from "@/src/components/careers/CareersHero";
import { ChampionMissionSection } from "@/src/components/careers/ChampionMissionSection";
import { InternshipsSection } from "@/src/components/careers/InternshipsSection";

export const metadata: Metadata = {
  title: "Careers at Bhumi — Join Our Team",
  description:
    "Explore career opportunities at Bhumi and join a passionate team working to empower communities, drive change, and create lasting social impact across India.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <ChampionMissionSection />
      <InternshipsSection />
    </>
  );
}
