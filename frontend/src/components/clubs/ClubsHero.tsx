"use client";

import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { clubs } from "@/src/data/clubs";

export const ClubsHero = () => {
  const { label, heading, headingHighlight, body, ctas } = clubs.hero;

  return (
    <section className="relative w-full overflow-hidden" style={{ height: 790 }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/clubs/clubs-hero-group.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-[430px]"
          >
            <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#f4ac3b] bg-[#f4ac3b]/20 rounded-full">
              {label || "Bhumi Clubs"}
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6">
              {heading}
              <br />
              {headingHighlight}
            </h1>
            <p className="text-white text-lg md:text-xl leading-relaxed mb-8">
              {body}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <PrimaryButton size="lg" href={ctas[0].href}>
                {ctas[0].label}
              </PrimaryButton>
              <SecondaryButton size="lg" variant="outline" href={ctas[1].href}>
                {ctas[1].label}
              </SecondaryButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
