"use client";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { ImageCard } from "@/components/ui/image-card";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { motion } from "framer-motion";
import { homepage } from "@/src/data/homepage";

export const WhatWeDoSection = () => {
  const { whatWeDo } = homepage;
  const { kicker, title, cards } = whatWeDo;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <SectionHeading
          kicker={kicker}
          title={title}
          center={false}
        />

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
              <div className="mt-6 flex flex-col gap-3 flex-1">
                <span className="inline-block text-xs font-semibold tracking-[0.15em] uppercase text-primary">
                  {card.label}
                </span>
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
