"use client";

import React from "react";

interface BrandLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ tone = "dark", compact = false }: BrandLogoProps) {
  const isLight = tone === "light";
  const strokePrimary = isLight ? "#F4F1EA" : "#102828";
  const brass = "#A68049";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Restrained geometric dental arch mark — bare linework, no tinted box */}
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5 23C5 13 9.8 7 16 7C22.2 7 27 13 27 23"
          stroke={strokePrimary}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8.5 23.5C10.8 25.6 13.3 26.5 16 26.5C18.7 26.5 21.2 25.6 23.5 23.5"
          stroke={brass}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="3.5"
          x2="16"
          y2="10.5"
          stroke={brass}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-[-0.02em] ${
            compact ? "text-[18px]" : "text-[20px]"
          } ${isLight ? "text-[#F4F1EA]" : "text-[#102828]"}`}
        >
          Smile Architect
        </span>
        {!compact && (
          <span
            className={`font-mono-meta mt-1 text-[11px] uppercase tracking-[0.12em] ${
              isLight ? "text-[#F4F1EA]/70" : "text-[#5C6664]"
            }`}
          >
            Nashik · Est. 2011
          </span>
        )}
      </span>
    </span>
  );
}
