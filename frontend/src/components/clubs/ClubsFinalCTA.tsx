"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { clubs } from "@/src/data/clubs";

export const ClubsFinalCTA = () => {
  const { heading, cta, cta2 } = clubs.finalCta;

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-black leading-tight max-w-3xl mx-auto">
            {heading}
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <SecondaryButton size="lg" variant="text" href={cta.href}>
              {cta.label}
            </SecondaryButton>
            <SecondaryButton size="lg" variant="outline" href={cta2.href}>
              {cta2.label}
            </SecondaryButton>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};
