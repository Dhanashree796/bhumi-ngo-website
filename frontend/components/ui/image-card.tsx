"use client";

import Image from "next/image";
import { cn } from "@/lib/design-tokens";
import { motion } from "framer-motion";

type ImageCardProps = {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: "square" | "4:3" | "3:2" | "16:9" | "hero" | "portrait";
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  priority?: boolean;
  width?: number;
  height?: number;
};

const aspectRatioMap: Record<string, string> = {
  square: "aspect-[1/1]",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
  "16:9": "aspect-[16/9]",
  hero: "aspect-[16/9]",
  portrait: "aspect-[4/5]",
};

const radiusMap: Record<string, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

export const ImageCard = ({
  src,
  alt,
  className,
  aspectRatio = "4:3",
  radius = "md",
  priority = false,
}: ImageCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden",
        aspectRatioMap[aspectRatio],
        radiusMap[radius],
        className,
      )}
      whileHover={{ y: -8 }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover w-full h-full"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </motion.div>
  );
};
