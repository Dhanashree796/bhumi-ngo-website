"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn } from "@/components/ui/animations";
import { about } from "@/src/data/about";
import { images } from "@/src/data/images";

export const AboutHero = () => {
  const { kicker, lines } = about.hero;
  const { hero: heroImage } = images.about;

  return (
    <section className="relative w-full overflow-hidden min-h-[85vh]">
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
      <div className="relative z-10 flex flex-col justify-center min-h-[85vh] px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-6 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
            {kicker}
          </span>
          <motion.div
            variants={fadeIn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8"
          >
            {lines.map((line, i) => (
              <motion.h1
                key={i}
                variants={fadeInUp}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
                className={`block text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight leading-tight ${
                  i === lines.length - 1 ? "font-serif italic text-[#f4ac3b]" : "text-white"
                }`}
              >
                {line}
              </motion.h1>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
