"use client";

import { useEffect, useState } from "react";

export interface AnimatedCounterProps {
  value: string;
  suffix?: string;
  prefix?: string;
  label?: string;
  decimals?: number;
  fontSize?: string;
  fontWeight?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  decimals = 0,
  fontSize = "text-3xl md:text-4xl",
  fontWeight = 700,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  const target = parseFloat(value) || 0;

  useEffect(() => {
    const start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = start + (target - start) * progress;
      setDisplayValue(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, target]);

  const formatted = displayValue.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return (
    <div className="text-center">
      <span className={`block ${fontSize} font-heading font-${fontWeight} tracking-tight text-black`}>
        {prefix}{formatted}{suffix}
      </span>
      {label && (
        <p className="text-sm md:text-base text-black/60 font-medium uppercase tracking-[0.1em]">
          {label}
        </p>
      )}
    </div>
  );
}

export default AnimatedCounter;
