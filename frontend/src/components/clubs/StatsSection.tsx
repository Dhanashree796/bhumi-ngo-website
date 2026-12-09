"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { PrimaryButton } from "@/components/ui/primary-button";
import { CountUp } from "@/components/ui/count-up";
import { clubs } from "@/src/data/clubs";

export const StatsSection = () => {
  const jotform = clubs.hero.ctas[0].href;

  return (
    <div className="relative z-20 -mt-24 md:-mt-28">
      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f4ac3b] rounded-2xl p-8 shadow-lg border-b-4 border-black/20">
            <p className="text-lg font-semibold text-black/80 mb-2">9 Cities . Across India</p>
            <p className="text-7xl md:text-8xl font-heading font-bold text-black mb-2"><CountUp target={58} suffix="+" /></p>
            <p className="text-base text-black/70 mb-6">Bhumi Clubs</p>
            <PrimaryButton size="md" href={jotform}>Join a Bhumi Club Near you</PrimaryButton>
          </div>
          <div className="bg-[#fde9d9] rounded-2xl p-8 shadow-lg border-b-4 border-black/20">
            <p className="text-lg font-semibold text-black/80 mb-2">100+ Volunteers</p>
            <p className="text-7xl md:text-8xl font-heading font-bold text-black mb-2"><CountUp target={50} suffix="+" /></p>
            <p className="text-base text-black/70 mb-6">Active College Clubs</p>
            <PrimaryButton size="md" href={clubs.hero.ctas[1].href}>Start Your Bhumi College Club</PrimaryButton>
          </div>
          <div className="bg-[#e6f2e6] rounded-2xl p-8 shadow-lg border-b-4 border-black/20">
            <p className="text-lg font-semibold text-black/80 mb-2">Empowering youth</p>
            <p className="text-7xl md:text-8xl font-heading font-bold text-black mb-2"><CountUp target={20000} format="k" suffix="+" /></p>
            <p className="text-base text-black/70">Youth Skilled and Mentored</p>
          </div>
        </div>
      </Container>
    </div>
  );
};
