"use client";

import { careers } from "@/src/data/careers";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";

const images = [
  "/images/careers/flexible.jpg",
  "/images/careers/collab.jpg",
  "/images/careers/wellbeing.jpg",
];

export function ChampionMissionSection() {
  const { heading, pillars, diversityStatement, cta } = careers.championMission;

  return (
    <Section padding="lg" background="white">
      <Container size="xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-5xl md:text-6xl font-heading font-bold mb-12"
        >
          <span className="text-[#75ac39]">Champion the </span>
          <span className="text-black italic font-serif">mission</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="bg-white rounded-2xl border border-black/10 overflow-hidden"
            >
              <div className="relative aspect-[4/3]">
                <Image src={images[i]} alt={p.title} fill className="object-cover" sizes="33vw" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-black mb-3">{p.title}</h3>
                <p className="text-base text-black/70 leading-relaxed">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="relative rounded-2xl overflow-hidden mb-12" style={{ height: 420, backgroundImage: "url('/images/careers/team-banner.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="absolute left-8 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-8 w-[45%]">
            <h3 className="text-3xl font-heading font-bold mb-4">
              <span className="text-black">We Are </span>
              <span className="text-[#f4ac3b]">All About</span>
            </h3>
            <p className="text-xl italic font-serif text-black/70 mb-6">
              Diversity, culture, respect, passion, and learning.
            </p>
            <a href={cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f4ac3b] text-white font-medium">
              View Openings Now
            </a>
          </div>
        </div>
        <p className="text-lg text-black/80 leading-relaxed text-center mb-8" dangerouslySetInnerHTML={{ __html: diversityStatement }} />
        <div className="flex justify-center">
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-9 py-4 text-lg font-medium text-white bg-[#75ac39] rounded-full">
            {cta.label}
          </a>
        </div>
      </Container>
    </Section>
  );
}
