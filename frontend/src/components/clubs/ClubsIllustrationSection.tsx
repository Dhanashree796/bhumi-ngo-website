"use client";

import { motion } from "framer-motion";

const bounce = (delay: number) => ({
  animate: { y: [0, -6, 0] },
  transition: { duration: 2.4, repeat: Infinity, delay, ease: "easeInOut" as const },
});

export const ClubsIllustrationSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.svg
          viewBox="0 0 400 220"
          className="w-full max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Four simplified figures */}
          <motion.g {...bounce(0)}>
            <circle cx="80" cy="70" r="22" fill="none" stroke="black" strokeWidth="3" />
            <line x1="80" y1="92" x2="80" y2="150" stroke="black" strokeWidth="3" />
            <line x1="80" y1="110" x2="55" y2="135" stroke="black" strokeWidth="3" />
            <line x1="80" y1="110" x2="105" y2="135" stroke="black" strokeWidth="3" />
          </motion.g>
          <motion.g {...bounce(0.4)}>
            <circle cx="160" cy="60" r="22" fill="none" stroke="black" strokeWidth="3" />
            <line x1="160" y1="82" x2="160" y2="140" stroke="black" strokeWidth="3" />
            <line x1="160" y1="100" x2="135" y2="125" stroke="black" strokeWidth="3" />
            <line x1="160" y1="100" x2="185" y2="125" stroke="black" strokeWidth="3" />
          </motion.g>
          <motion.g {...bounce(0.8)}>
            <circle cx="240" cy="60" r="22" fill="none" stroke="black" strokeWidth="3" />
            <line x1="240" y1="82" x2="240" y2="140" stroke="black" strokeWidth="3" />
            <line x1="240" y1="100" x2="215" y2="125" stroke="black" strokeWidth="3" />
            <line x1="240" y1="100" x2="265" y2="125" stroke="black" strokeWidth="3" />
          </motion.g>
          <motion.g {...bounce(1.2)}>
            <circle cx="320" cy="70" r="22" fill="none" stroke="black" strokeWidth="3" />
            <line x1="320" y1="92" x2="320" y2="150" stroke="black" strokeWidth="3" />
            <line x1="320" y1="110" x2="295" y2="135" stroke="black" strokeWidth="3" />
            <line x1="320" y1="110" x2="345" y2="135" stroke="black" strokeWidth="3" />
          </motion.g>
        </motion.svg>
        <p className="mt-10 text-2xl md:text-3xl font-serif italic text-black">
          Young people are often told they are the future.
        </p>
        <p className="text-2xl md:text-3xl font-serif italic text-[#f4ac3b]">
          At Bhumi, they are already shaping it.
        </p>
      </div>
    </section>
  );
};
