"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { HandHeart, ArrowUp, Users } from "lucide-react";
import { volunteer } from "@/src/data/volunteer";

const icons = [HandHeart, ArrowUp, Users, HandHeart, ArrowUp];

export const BenefitsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.children;
      if (!cards) return;
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, cardsRef);
    return () => ctx.revert();
  }, []);

  const { benefits } = volunteer as unknown as { benefits: { number: string; title: string; description: string }[] };

  return (
    <section ref={sectionRef} style={{ backgroundColor: "#FBEBD7" }}>
      <Section padding="lg">
        <Container size="xl">
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
          >
            {benefits.map((b, i) => {
              const Icon = icons[i % icons.length];
              const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
              return (
                <div
                  key={i}
                  className={`${span} bg-white rounded-2xl border border-black/10 p-8 flex flex-col gap-6`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-full bg-[#f4ac3b] text-black text-sm font-bold flex items-center justify-center">
                      {b.number}
                    </span>
                    <Icon className="w-12 h-12 text-black/40" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl md:text-[28px] font-heading font-bold text-[#3b2f2f] leading-tight whitespace-pre-line">
                    {b.title}
                  </h3>
                  <p className="text-base md:text-lg text-black/60 leading-relaxed">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
    </section>
  );
};
