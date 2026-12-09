"use client";

import { motion } from "framer-motion";
import { careers } from "@/src/data/careers";

export function CareersHero() {
  const { cta, internshipCta } = careers.hero;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: 800, backgroundImage: "url('/images/careers/careers-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full" style={{ marginLeft: "10%" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-white text-black text-xs font-bold rounded">
                Great Place To Work Certified
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
              Change Today...
              <br />
              <span className="text-[#f4ac3b] italic font-serif">Change Tomorrow.</span>
            </h1>
            <p className="text-white text-lg leading-relaxed max-w-[560px] mb-8">
              Working with Bhumi means feeling empowered to make a difference. Our culture empowers every individual to be his or her best. This has been instrumental in creating the impact we have created. Come, be a part of the team that strives to touch the hearts of our communities through carefully nurtured values.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium">
                Check Our Openings Now
              </a>
              <a href={internshipCta.href} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white text-white font-medium">
                Check Our Internship Opportunities
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
