"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CLINIC_INFO,
  PATIENT_VOICES,
  STORY_CATEGORIES,
  StoryCategory,
} from "@/data/clinicData";
import { EDITORIAL_EASE, EditorialHeading } from "./MotionPrimitives";

export function PatientStories() {
  const [activeTab, setActiveTab] = useState<StoryCategory>("All");

  const filtered = useMemo(() => {
    if (activeTab === "All") return PATIENT_VOICES;
    return PATIENT_VOICES.filter((voice) => voice.category === activeTab);
  }, [activeTab]);

  return (
    <section
      id="stories"
      className="scroll-mt-28 border-b border-[#E2DDD2] bg-[#F7F5F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            eyebrow="Patient Voices"
            title={
              <>
                What patients say long after{" "}
                <em className="font-normal italic text-[#A68049]">treatment</em>.
              </>
            }
          />

          {/* Minimal Underline Tabs */}
          <div className="border-b border-[#E2DDD2] lg:mb-1">
            <div
              role="tablist"
              aria-label="Filter patient voices"
              className="no-scrollbar flex items-center gap-6 overflow-x-auto"
            >
              {STORY_CATEGORIES.map((category) => {
                const isActive = activeTab === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(category)}
                    className={`relative min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap pb-2.5 text-[13.5px] font-medium transition-colors ${
                      isActive
                        ? "text-[#102828]"
                        : "text-[#5C6664] hover:text-[#132322]"
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="voices-underline"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#A68049]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pull-Quote Editorial Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((voice) => (
              <motion.blockquote
                key={voice.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col justify-between border border-[#E2DDD2] bg-white p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-[48px] leading-[0.65] text-[#A68049]"
                    >
                      &ldquo;
                    </span>
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                      {voice.tag}
                    </span>
                  </div>

                  <p className="font-display mt-5 text-[20px] font-normal leading-[1.48] tracking-[-0.012em] text-[#132322] sm:text-[22px]">
                    {voice.quote}
                  </p>
                </div>

                <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2DDD2] pt-4">
                  <span className="text-[12.5px] font-medium text-[#4E5B59]">
                    {voice.attribution}
                  </span>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#8F6A34]">
                    {voice.platform}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-7 text-[12.5px] italic text-[#5C6664]">
          Representative feedback themes from verified public reviews on Google (
          {CLINIC_INFO.ratings.googleRating}★) and Practo (
          {CLINIC_INFO.ratings.practoStories} stories).
        </p>
      </div>
    </section>
  );
}
