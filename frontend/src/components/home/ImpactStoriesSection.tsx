"use client";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { ImageCard } from "@/components/ui/image-card";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { motion } from "framer-motion";
import { homepage } from "@/src/data/homepage";

export const ImpactStoriesSection = () => {
  const { impact } = homepage;
  const { title, body, stats } = impact;

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        <SectionHeading kicker="" title={title} subtitle={body} center={true} />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex flex-col items-center h-full"
            >
              <div className="flex-shrink-0 w-full max-w-md">
                <ImageCard
                  src={stat.image}
                  alt={stat.label}
                  aspectRatio="4:3"
                  radius="xl"
                  priority={i === 0}
                />
              </div>
              <div className="mt-8 flex flex-col items-center gap-3 text-center">
                <span className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-black">
                  {stat.value}
                </span>
                <p className="text-base text-muted leading-relaxed max-w-md px-4">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
};
