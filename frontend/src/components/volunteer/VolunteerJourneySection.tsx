"use client";

import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PrimaryButton } from "@/components/ui/primary-button";
import { volunteer } from "@/src/data/volunteer";

export const VolunteerJourneySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(leftRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" } });
      }
      if (cardsRef.current) {
        const cards = Array.from(cardsRef.current.children) as HTMLElement[];
        cards.forEach((card, i) => {
          const fromX = i % 2 === 0 ? -130 : 130;
          gsap.fromTo(card, { x: fromX, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: i * 0.15, scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none none" } });
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const { body, steps, cta } = volunteer.journey;

  return (
    <section ref={sectionRef} className="w-full" style={{ backgroundColor: "#FF9F1C" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[38%_62%] gap-10 items-start">
        <div ref={leftRef}>
          <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-6">
            <span className="text-black">Apply. Get</span>
            <br />
            <span className="text-black">matched.</span>
            <br />
            <span className="text-white">Attend orientation.</span>
            <br />
            <span className="text-white italic font-serif">Start changing lives.</span>
          </h2>
          <p className="text-white font-bold text-lg md:text-xl leading-relaxed mb-8">
            {body}
          </p>
          <PrimaryButton size="lg" href={cta.href}>
            {cta.label}
          </PrimaryButton>
        </div>
        <div ref={cardsRef} className="flex flex-col gap-5">
          {steps.map((step, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 md:p-8 flex items-start gap-5">
              <span className="w-11 h-11 rounded-full bg-[#FF9F1C] text-white font-bold flex items-center justify-center flex-shrink-0">
                {step.number}
              </span>
              <div>
                <h3 className="text-xl md:text-2xl font-heading font-semibold text-black mb-2">
                  {step.title}
                </h3>
                <p className="text-base md:text-lg text-black/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
