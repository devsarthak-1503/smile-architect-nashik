"use client";

import React from "react";
import { CLINIC_INFO } from "@/data/clinicData";
import { FadeIn } from "./MotionPrimitives";

const METRICS = [
  {
    figure: "4.9",
    suffix: "★",
    caption: `${CLINIC_INFO.ratings.googleReviews} Verified Google Reviews`,
  },
  {
    figure: CLINIC_INFO.ratings.practoStories,
    suffix: "",
    caption: "Practo Patient Stories",
  },
  {
    figure: "Top 3",
    suffix: "",
    caption: `ThreeBestRated Nashik (${CLINIC_INFO.ratings.threeBestYears} · ${CLINIC_INFO.ratings.threeBestScore})`,
  },
  {
    figure: "19+ Yrs",
    suffix: "",
    caption: "Specialist Clinical Practice",
  },
] as const;

export function ProofStrip() {
  return (
    <section
      aria-label="Clinic credentials summary"
      className="border-y border-[#E2DDD2] bg-[#F7F5F0]"
    >
      <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {METRICS.map((item, idx) => {
            const borderClasses = [
              idx % 2 === 0 ? "border-r border-[#E2DDD2] lg:border-r" : "lg:border-r lg:border-[#E2DDD2]",
              idx < 2 ? "border-b border-[#E2DDD2] lg:border-b-0" : "",
              idx === 3 ? "lg:border-r-0" : "",
            ].join(" ");

            return (
              <div
                key={item.figure}
                className={`py-5 pr-4 sm:py-6 ${idx % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${idx === 2 ? "lg:pl-8" : ""} ${borderClasses}`}
              >
                <p className="font-display text-[28px] font-normal leading-none tracking-[-0.025em] text-[#132322] tabular-nums sm:text-[34px]">
                  {item.figure}
                  {item.suffix && (
                    <span className="ml-1 text-[22px] text-[#A68049] sm:text-[26px]">
                      {item.suffix}
                    </span>
                  )}
                </p>
                <p className="mt-2.5 text-[12.5px] leading-[1.45] text-[#4E5B59] sm:text-[13px]">
                  {item.caption}
                </p>
              </div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
