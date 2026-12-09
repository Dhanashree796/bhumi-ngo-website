"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/design-tokens";
import { useEffect } from "react";

type AnimatedCounterProps = {
  value: number | string;
  className?: string;
  label?: string;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  fontSize?: string;
  fontWeight?: number;
};

export const AnimatedCounter = ({
  value,
  className,
  label,
  suffix = "",
  prefix = "",
  decimals = 0,
  fontSize = "text-3xl md:text-5xl",
  fontWeight = 700,
}: AnimatedCounterProps) => {
  const numericValue = typeof value === "string" ? parseFloat(value.replace(/[^0-9.]/g, "")) || 0 : value;
  const opacity = useMotionValue(0);
  const y = useMotionValue(20);
  const number = useMotionValue(0);

  useEffect(() => {
    opacity.set(1);
    y.set(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const spring = useSpring(number, { damping: 25, stiffness: 300 });

  useEffect(() => {
    number.set(0);
    number.set(numericValue);
  }, [numericValue, number]);

  const displayNumber = useTransform(spring, (v) => v.toFixed(decimals));

  return (
    <motion.div
      className={cn("flex flex-col items-center gap-1", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.span
        className={cn("block font-heading font-semibold tracking-tight text-black", fontSize)}
        style={{ fontWeight }}
      >
        {prefix}
        <motion.span style={{ display: "inline-block" }}>
          {displayNumber}
        </motion.span>
        {suffix}
      </motion.span>
      {label && (
        <span className="text-xs uppercase tracking-wide text-muted">
          {label}
        </span>
      )}
    </motion.div>
  );
};
