"use client";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/components/ui/animations";
import { about } from "@/src/data/about";
import { images } from "@/src/data/images";

export const LeadershipSection = () => {
  const { heading, members } = about.leadership;
  const leadershipImages = images.about.leadership;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-black leading-tight mb-8">
            {heading}
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {members.map((member, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex flex-col items-center p-6 rounded-2xl border border-black/10 bg-white"
            >
              <div className="w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
                <Image
                  src={leadershipImages[i].src}
                  alt={leadershipImages[i].alt}
                  fill
                  className="object-cover w-full h-full"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 12vw"
                  priority={i === 0}
                />
              </div>
              <h3 className="text-lg font-heading font-semibold text-black mb-2">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-primary uppercase tracking-wide text-center">
                {member.role}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
};
