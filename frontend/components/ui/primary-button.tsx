"use client";

import { cn } from "@/lib/design-tokens";
import { motion } from "framer-motion";

type PrimaryButtonProps = {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  href?: string;
};

export const PrimaryButton = ({
  children,
  className,
  disabled = false,
  onClick,
  type = "button",
  size = "md",
  fullWidth = false,
  href,
}: PrimaryButtonProps) => {
  const sizeMap: Record<string, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const baseClasses = cn(
    "inline-flex items-center justify-center font-medium rounded-xl transition-colors",
    "bg-primary text-white",
    "hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    sizeMap[size],
    fullWidth ? "w-full" : "",
    className,
  );

  const linkClasses = cn(
    baseClasses,
    "no-underline",
    disabled ? "pointer-events-none" : "",
  );

  return href ? (
    <a
      href={href}
      className={linkClasses}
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
