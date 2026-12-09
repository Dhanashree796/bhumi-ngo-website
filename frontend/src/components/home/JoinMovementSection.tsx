"use client";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { motion } from "framer-motion";
import { homepage } from "@/src/data/homepage";

export const JoinMovementSection = () => {
  const { join } = homepage;
  const { kicker, title, body, buttons, image } = join;

  return (
    <Section padding="md" background="white">
      <Container size="xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <SectionHeading kicker={kicker} title={title} subtitle={body} center={false} />
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                {buttons.map((btn, i) => (
                  <a
                    key={i}
                    href={btn.href}
                    className={
                      btn.variant === "primary"
                        ? "inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-[#75ac39] rounded-full border border-transparent hover:bg-[#5d8c2e] transition-colors no-underline"
                        : "inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary hover:text-primary/80 transition-colors no-underline"
                    }
                  >
                    {btn.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="flex-1 lg:w-1/2 relative">
            <div className="aspect-[4/3] w-full h-full rounded-xl overflow-hidden shadow-2xl border border-black/10">
              <Image
                src={image}
                alt="Volunteers joining the movement"
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
