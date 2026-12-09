"use client";

import { cn } from "@/lib/design-tokens";
import { motion } from "framer-motion";

type SecondaryButtonProps = {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  href?: string;
  variant?: "outline" | "text" | "ghost";
};

export const SecondaryButton = ({
  children,
  className,
  disabled = false,
  onClick,
  type = "button",
  size = "md",
  fullWidth = false,
  href,
  variant = "outline",
}: SecondaryButtonProps) => {
  const sizeMap: Record<string, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantMap: Record<string, string> = {
    outline:
      "border border-primary text-primary bg-transparent hover:bg-primary hover:text-white",
    text: "text-primary hover:bg-primary-light hover:text-primary/90",
    ghost: "text-black hover:bg-black/10",
  };

  const baseClasses = cn(
    "inline-flex items-center justify-center font-medium rounded-xl transition-colors",
    variantMap[variant],
    "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    sizeMap[size],
    fullWidth ? "w-full" : "",
    className,
  );

  return href ? (
    <a
      href={href}
      className={cn(baseClasses, "no-underline", disabled ? "pointer-events-none" : "")}
      onClick={onClick}
    >
      {children}
    </a>
  ) : (
    <motion.button
      type={type}
      className={baseClasses}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};
