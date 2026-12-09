"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { ImageCard } from "@/components/ui/image-card";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { motion } from "framer-motion";
import { homepage } from "@/src/data/homepage";

export const ChallengeSection = () => {
  const { challenge } = homepage;
  const { cards } = challenge;

  return (
    <Section padding="md" background="cream" className="pt-24 md:pt-32">
      <Container size="xl">
        {/* Centered heading */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#f4ac3b] bg-[#f4ac3b]/10 rounded-full">
            THE CHALLENGE
          </span>
          <h2 className="mb-6 font-heading font-bold tracking-tight text-black text-5xl md:text-6xl lg:text-7xl leading-tight">
            <span className="text-[#75ac39]">Millions of Children</span>{" "}
            <span className="text-black">Risk Being</span>
            <br />
            <span className="font-serif italic text-black">Left Behind</span>
          </h2>
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
            Without urgent action today, an entire generation of India&apos;s most{" "}
            <strong className="text-black">vulnerable children</strong> will grow up without the
            education, skills, or confidence to shape their own futures.
          </p>
        </div>

        {/* Challenge cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex flex-col h-full"
            >
              <div className="flex-shrink-0">
                <ImageCard
                  src={card.image}
                  alt={card.title}
                  aspectRatio="4:3"
                  radius="md"
                  priority={i === 0}
                />
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <h3 className="text-lg md:text-xl font-heading font-semibold tracking-tight text-black">
                  {card.title}
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {card.body}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
};
