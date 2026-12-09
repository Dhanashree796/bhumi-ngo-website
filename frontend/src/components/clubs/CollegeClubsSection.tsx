"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { PrimaryButton } from "@/components/ui/primary-button";
import { CountUp } from "@/components/ui/count-up";
import { clubs } from "@/src/data/clubs";
import { images } from "@/src/data/images";

const stats = [
  { target: 100, suffix: "+", format: "number" as const, l: "college partners" },
  { target: 25, suffix: "", format: "number" as const, l: "active Bhumi College Clubs" },
  { target: 50, suffix: "+", format: "number" as const, l: "cities" },
  { target: 50000, suffix: "+", format: "k" as const, l: "students engaged" },
  { target: 200, suffix: "+", format: "number" as const, l: "student leaders" },
  { target: 100000, suffix: "+", format: "k" as const, l: "volunteer hours contributed" },
];

export const CollegeClubsSection = () => {
  const { heading, subhead, body, cta } = clubs.collegeClubs;
  const { collegeClubs } = images.clubs;

  return (
    <Section padding="md" background="cream">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:flex lg:items-center lg:gap-16"
        >
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <span className="inline-block mb-6 text-xs font-semibold tracking-[0.15em] uppercase text-primary">
              BHUMI COLLEGE CLUBS
            </span>
            <h2 className="text-5xl md:text-7xl font-heading font-semibold tracking-tight text-black leading-tight mb-6">
              {heading}
            </h2>
            <p className="text-lg md:text-xl text-black/80 leading-relaxed max-w-lg mb-8">
              {subhead}
            </p>
            <p className="text-lg text-black/80 leading-relaxed max-w-lg mb-6">
              {body}
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-10 text-black">
              <li>Campus-based social impact campaigns and city-wide volunteer drives</li>
              <li>Internship and fellowship pathways</li>
              <li>Leading a Student Leadership Team on your own campus</li>
              <li>Competing for recognition at the Bhumi Campus Awards (BCA)</li>
            </ul>
            <PrimaryButton size="lg" href={cta.href}>
              {cta.label}
            </PrimaryButton>
          </div>
          <div className="lg:w-1/2 relative overflow-hidden rounded-[24px] aspect-[4/5] bg-[#f7f6f0]">
            <Image
              src={collegeClubs.src}
              alt={collegeClubs.alt}
              fill
              className="object-cover w-full h-full"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 ${i % 2 === 0 ? "bg-[#fff7e0]" : "bg-[#e8f2e8]"}`}
            >
              <p className="text-4xl md:text-5xl font-heading font-bold text-black"><CountUp target={s.target} suffix={s.suffix} format={s.format} /></p>
              <p className="text-base text-black mt-2">{s.l}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
