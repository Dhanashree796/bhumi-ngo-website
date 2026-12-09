"use client";

import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/primary-button";
import { wstp } from "@/src/data/wstp";

export const WSTPHero = () => {
  const { heading, subhead, body, cta } = wstp.hero;

  return (
    <section className="relative w-full overflow-hidden" style={{ height: 640 }}>
      <div
        className="absolute inset-0 bg-cover bg-right"
        style={{ backgroundImage: "url('/images/wstp/wstp-hero-replacement.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#3b4a3a]/70" />
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-4">
              {heading}
            </h1>
            <p className="text-2xl md:text-3xl font-serif italic text-white mb-6">
              {subhead}
            </p>
            <p className="text-white text-lg leading-relaxed mb-8">
              {body}
            </p>
            <PrimaryButton size="lg" href={cta.href}>
              {cta.label}
            </PrimaryButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
