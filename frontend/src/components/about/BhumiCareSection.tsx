"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import { PrimaryButton } from "@/components/ui/primary-button";
import { about } from "@/src/data/about";

export const BhumiCareSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      if (leftRef.current) gsap.fromTo(leftRef.current, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" } });
      if (rightRef.current) gsap.fromTo(rightRef.current, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const { heading, body, cta } = about.bhumiCare;

  return (
    <section ref={sectionRef}>
      <Section padding="lg" background="white">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div ref={leftRef}>
              <span className="inline-block mb-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#f4ac3b]">
                Bhumi Care
              </span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight mb-6">
                {heading}
              </h2>
              <p className="text-lg text-black/70 leading-relaxed mb-8 max-w-xl">
                {body}
              </p>
              <PrimaryButton size="lg" href={cta.href}>
                {cta.label}
              </PrimaryButton>
            </div>
            <div ref={rightRef} className="relative w-full h-[360px] md:h-[440px] rounded-2xl overflow-hidden">
              <Image src="/images/about/bhumi-care.jpg" alt="Indian children and young people learning around a laptop" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </Container>
      </Section>
    </section>
  );
};
