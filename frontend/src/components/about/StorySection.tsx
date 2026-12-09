"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { about } from "@/src/data/about";
import { images } from "@/src/data/images";

export const StorySection = () => {
  const { body } = about.hero;
  const { story: storyImage } = images.about;

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <p className="text-lg md:text-xl text-black/80 leading-relaxed">
            {body}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl"
        >
          <Image
            src={storyImage.src}
            alt={storyImage.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
            priority
          />
        </motion.div>
      </Container>
    </Section>
  );
};
