"use client";

import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import { about } from "@/src/data/about";
import { images } from "@/src/data/images";

export const BhumiValues = () => {
  const { intro, subContext, values } = about.values;
  const { eyeExam } = images.about;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end start"] });
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -140]);

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        {/* Top introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block mb-6 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#f4ac3b] bg-[#f4ac3b]/10 rounded-full">
            BHUMI VALUES
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading tracking-tight text-black leading-tight mb-6">
            <span className="font-bold">Together, we build</span>{" "}
            <span className="font-light">lasting impact.</span>
          </h2>
          <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-3xl">
            {intro}
          </p>
        </motion.div>

        {/* Green panel + image */}
        <div ref={rowRef} className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-0">
          {/* Green panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 lg:w-1/2 bg-[#75ac39] rounded-2xl lg:rounded-r-none p-8 md:p-12 text-white"
          >
            <p className="text-lg md:text-xl leading-relaxed mb-8 text-white/90">
              {subContext}
            </p>
            <div className="space-y-4">
              {values.map((value, i) => (
                <div key={i} className="border-b border-white/20 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between py-4 text-left"
                    aria-expanded={openIndex === i}
                  >
                    <span className="text-xl md:text-2xl font-heading font-semibold text-white">
                      {value.name}
                    </span>
                    <span className="text-2xl text-white/80 ml-4">
                      {openIndex === i ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === i ? "max-h-40 opacity-100 pb-4" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-base md:text-lg text-white/80 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex-1 lg:w-1/2 relative">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-2xl lg:rounded-l-none overflow-hidden shadow-2xl">
              <motion.div
                style={{ y, scale: 1.15 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full"
              >
                <Image
                  src={eyeExam.src}
                  alt={eyeExam.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
