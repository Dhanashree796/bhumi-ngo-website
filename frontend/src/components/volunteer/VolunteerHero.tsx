"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { PrimaryButton } from "@/components/ui/primary-button";
import { images } from "@/src/data/images";

const slides = [
  "/images/home/impact/volunteers.jpg",
  "/images/home/impact/children.jpg",
  "/images/volunteer/programs/teaching.jpg",
  "/images/volunteer/why-volunteer/community.jpg",
  "/images/volunteer/cta/cta.jpg",
];

export const VolunteerHero = () => {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useGSAP(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.05 });
    });
  }, { scope: containerRef });

  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === active) {
        gsap.to(el, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" });
      } else {
        gsap.to(el, { opacity: 0, scale: 1.05, duration: 1, ease: "power2.out" });
      }
    });
  }, [active]);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const go = (idx: number) => {
    setActive(idx);
    startTimer();
  };

  return (
    <section className="px-4 md:px-8 lg:px-12 py-6">
      <div
        ref={containerRef}
        className="relative mx-auto max-w-[1400px] rounded-[30px] overflow-hidden bg-[#f4ac3b] flex flex-col lg:flex-row md:min-h-[695px]"
      >
        <div className="lg:w-[46%] px-6 md:px-12 pt-10 pb-8 md:py-12 flex flex-col justify-start md:justify-center">
          <h1 className="mt-6 md:mt-0 text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight leading-tight text-black mb-4 md:mb-6">
            Be Part of
            <br />
            <span className="text-white">Something Bigger</span>
          </h1>
          <p className="text-base md:text-[21px] text-white font-semibold leading-snug md:leading-relaxed max-w-[550px] mb-6 md:mb-8">
            Showing up for children, communities, and causes that can&apos;t afford to be ignored, across India, for nearly two decades. Bhumi Clubs is where youth like you choose to become extraordinary changemakers.
          </p>
          <div>
            <PrimaryButton size="lg" href="#transformative-1">
              Sign Up to Volunteer
            </PrimaryButton>
          </div>
        </div>
        <div className="relative lg:w-[54%] min-h-[400px]">
          {slides.map((src, i) => (
            <div
              key={src}
              ref={(el) => { slideRefs.current[i] = el; }}
              className="absolute inset-0"
            >
              <Image src={src} alt="Bhumi volunteer" fill className="object-cover" sizes="54vw" />
            </div>
          ))}
          <button
            onClick={() => go((active - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={() => go((active + 1) % slides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center"
            aria-label="Next"
          >
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`w-2.5 h-2.5 rounded-full ${i === active ? "bg-white" : "bg-white/50"}`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
