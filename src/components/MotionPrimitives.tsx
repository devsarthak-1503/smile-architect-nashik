"use client";

import React from "react";
import { motion } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function FadeIn({ children, className = "", delay = 0 }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function EditorialHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  className = "",
}: EditorialHeadingProps) {
  const isDark = tone === "dark";

  return (
    <FadeIn className={className}>
      <p
        className={`font-mono-meta text-[11px] uppercase tracking-[0.14em] ${
          isDark ? "text-[#D4BC91]" : "text-[#8F6A34]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-3 text-[30px] font-normal leading-[1.12] tracking-[-0.025em] sm:text-[40px] lg:text-[44px] ${
          isDark ? "text-[#F4F1EA]" : "text-[#132322]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-[15.5px] leading-[1.68] sm:text-[16px] ${
            isDark ? "text-[#F4F1EA]/75" : "text-[#4E5B59]"
          }`}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
