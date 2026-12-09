import Image from "next/image";

export interface ImageCardProps {
  src: string;
  alt: string;
  aspectRatio?: "square" | "4/3" | "3/2" | "16:9" | "hero" | "portrait";
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  priority?: boolean;
  className?: string;
}

const ASPECT_RATIO_CLASSES: Record<string, string> = {
  square: "aspect-[1/1]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "16:9": "aspect-[16/9]",
  hero: "aspect-[16/9]",
  portrait: "aspect-[4/5]",
};

const RADIUS_CLASSES: Record<string, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

export function ImageCard({
  src,
  alt,
  aspectRatio = "4/3",
  radius = "md",
  priority = false,
  className,
}: ImageCardProps) {
  return (
    <div
      className={`relative overflow-hidden ${ASPECT_RATIO_CLASSES[aspectRatio]} ${RADIUS_CLASSES[radius]} ${className ?? ""}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover w-full h-full"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
      />
    </div>
  );
}

export default ImageCard;
