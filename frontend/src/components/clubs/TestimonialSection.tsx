"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { clubs } from "@/src/data/clubs";

export const TestimonialSection = () => {
  const { quote, heading, subhead, body, stat, cta, cta2 } = clubs.testimonial;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-8"
        >
          <p className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-black leading-tight italic max-w-3xl mx-auto">
            {quote}
          </p>
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-black leading-tight">
              {heading}
            </h2>
            <span className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-[#ff9f1c]">
              {subhead}
            </span>
          </div>
          <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-2xl mx-auto">
            {body}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-3xl font-heading font-bold text-black">
              <span>{stat.number}</span>
              <span className="text-lg text-black/60">{stat.label}</span>
            </div>
            <PrimaryButton size="lg" href={cta.href}>
              {cta.label}
            </PrimaryButton>
            <SecondaryButton size="lg" variant="outline" href={cta2.href}>
              {cta2.label}
            </SecondaryButton>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};
