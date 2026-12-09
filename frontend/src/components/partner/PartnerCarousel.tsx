"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  { src: "/images/partner/csr-volunteering-01.jpg", alt: "Corporate volunteering" },
  { src: "/images/partner/csr-education-02.jpg", alt: "Education support" },
  { src: "/images/partner/csr-community-03.jpg", alt: "Community development" },
];

export const PartnerCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), 4000);
    return () => clearInterval(id);
  }, [paused]);

  const go = (i: number) => setActive(i);

  return (
    <div
      className="relative max-w-5xl mx-auto overflow-hidden rounded-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[16/9]">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={s.src} alt={s.alt} fill className="object-cover" sizes="100vw" />
          </div>
        ))}
      </div>
      <button onClick={() => go((active - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10">‹</button>
      <button onClick={() => go((active + 1) % slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 rounded-full w-10 h-10">›</button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => go(i)} className={`w-2.5 h-2.5 rounded-full ${i === active ? "bg-white" : "bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
};
