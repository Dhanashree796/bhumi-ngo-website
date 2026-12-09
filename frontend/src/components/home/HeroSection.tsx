"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { CountUp } from "@/components/ui/count-up";
import { homepage } from "@/src/data/homepage";
import { images } from "@/src/data/images";

export const HeroSection = () => {
  const { hero } = homepage;
  const { hero: heroImage } = images;

  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[90vh]">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Dark gradient overlay - darker on left */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center min-h-[80vh] md:min-h-[90vh] px-[54px] max-w-[550px] ml-0 pt-[80px] md:pt-[155px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
            {hero.kicker}
          </span>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mb-6"
          >
            <motion.h1
              variants={staggerItem}
              className="block text-4xl md:text-[76px] font-heading font-normal tracking-tight text-white leading-[1.12]"
            >
              {hero.lines[0]}
            </motion.h1>
            <motion.h1
              variants={staggerItem}
              className="block text-4xl md:text-[76px] font-serif italic tracking-tight text-[#f4ac3b] leading-[1.12]"
            >
              {hero.lines[1]}
            </motion.h1>
            <motion.h1
              variants={staggerItem}
              className="block text-4xl md:text-[76px] font-heading font-normal tracking-tight text-white leading-[1.12]"
            >
              {hero.lines[2]}
            </motion.h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-6 text-2xl md:text-[36px] font-serif italic text-white leading-[1.2] max-w-lg"
          >
            {hero.subhead}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mb-10 text-base md:text-[20px] text-white/80 leading-relaxed max-w-xl"
          >
            {hero.body}
          </motion.p>

          {/* Stat chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 md:gap-10 mb-12"
          >
            {hero.stats.map((stat, i) => (
              <motion.span
                key={i}
                variants={staggerItem}
                className="flex items-baseline gap-1.5"
              >
                {"value" in stat && stat.value && (
                  <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    {stat.value}
                  </span>
                )}
                <span className="text-xs md:text-sm font-medium text-white/70 tracking-wide">
                  {stat.label}
                </span>
              </motion.span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <PrimaryButton size="lg" href={hero.cta.primary.href}>
              {hero.cta.primary.label}
            </PrimaryButton>
            <SecondaryButton size="lg" variant="outline" href={hero.cta.secondary.href}>
              {hero.cta.secondary.label}
            </SecondaryButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Statistics Cards - overlapping bottom of hero */}
      <div className="relative z-20 -mb-16 md:-mb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Card 1 - Orange */}
          <div className="bg-[#f4ac3b] rounded-2xl shadow-lg border-b-4 border-[#d4891a] p-6 md:p-8">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2"><CountUp target={150} suffix="K+" /></div>
            <div className="text-lg md:text-xl font-bold text-white mb-1">Volunteers Engaged</div>
            <div className="text-sm text-white/80">Across India</div>
          </div>
          {/* Card 2 - Peach */}
          <div className="bg-[#fde8d0] rounded-2xl shadow-lg border-b-4 border-[#e8c4a0] p-6 md:p-8">
            <div className="text-4xl md:text-5xl font-bold text-[#d4891a] mb-2"><CountUp target={95} suffix="K+" /></div>
            <div className="text-lg md:text-xl font-bold text-[#d4891a] mb-1">Children Reached Every Year</div>
            <div className="text-sm text-[#d4891a]/70">Across communities</div>
          </div>
          {/* Card 3 - Green */}
          <div className="bg-[#e8f5d8] rounded-2xl shadow-lg border-b-4 border-[#75ac39] p-6 md:p-8">
            <div className="text-4xl md:text-5xl font-bold text-[#5d8c2e] mb-2"><CountUp target={20} suffix="+" /></div>
            <div className="text-lg md:text-xl font-bold text-[#5d8c2e] mb-1">Years of Impact</div>
            <div className="text-sm text-[#5d8c2e]/70">Since 2006</div>
          </div>
        </div>
      </div>
    </section>
  );
};
