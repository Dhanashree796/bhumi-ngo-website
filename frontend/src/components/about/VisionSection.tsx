"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { about } from "@/src/data/about";
import { images } from "@/src/data/images";

export const VisionSection = () => {
  const { vision } = about;
  const { vision: visionImage } = images.about;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [100, -30]);

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 lg:w-1/2 relative" ref={ref}>
            <motion.div
              style={{ y }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src={visionImage.src}
                alt={visionImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                priority
              />
            </motion.div>
          </div>
          <div className="flex-1 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#f4ac3b] bg-[#f4ac3b]/10 rounded-full">
                {vision.label}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-black leading-tight">
                {vision.statement}
              </h2>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
