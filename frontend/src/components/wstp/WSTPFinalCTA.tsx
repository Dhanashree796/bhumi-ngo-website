"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { wstp } from "@/src/data/wstp";

export const WSTPFinalCTA = () => {
  const { ctas, secondary } = wstp.finalCta;

  return (
    <Section padding="lg" background="white" className="!bg-[#70AD37]">
      <Container size="xl">
        <div className="text-center">
          <p className="text-base font-bold tracking-[1px] uppercase text-white mb-6">
            BE PART OF THE CHANGE
          </p>
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
            Help a school grow. Help a
            <br />
            child go further.
          </h2>
          <p className="text-lg md:text-xl text-white leading-relaxed max-w-[880px] mx-auto mb-8">
            Bring your time, skills, or support to a child’s learning journey. Become a Fellow, volunteer with Bhumi, partner to improve school facilities, or help a scholar continue their education.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <PrimaryButton size="lg" href={ctas[0].href}>
              {ctas[0].label}
            </PrimaryButton>
            <SecondaryButton size="lg" variant="outline" href={ctas[1].href}>
              {ctas[1].label} →
            </SecondaryButton>
          </div>
          <p className="text-base font-bold text-white">
            {secondary}
          </p>
        </div>
      </Container>
    </Section>
  );
};
