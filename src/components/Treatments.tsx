"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  DoctorId,
  DOCTORS,
  TREATMENT_CATEGORIES,
  TreatmentCategory,
  TREATMENTS,
} from "@/data/clinicData";
import { EDITORIAL_EASE, EditorialHeading } from "./MotionPrimitives";

interface TreatmentsProps {
  onRequestTreatment: (payload: { treatment: string; doctor: DoctorId }) => void;
}

export function Treatments({ onRequestTreatment }: TreatmentsProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(TREATMENTS[0].id);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const activeTreatment = useMemo(
    () => filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? TREATMENTS[0],
    [filtered, selectedId]
  );

  const leadDoctor = useMemo(
    () =>
      DOCTORS.find((d) => d.id === activeTreatment.leadDoctor) ?? DOCTORS[0],
    [activeTreatment]
  );

  const handleCategoryChange = (category: TreatmentCategory) => {
    setActiveCategory(category);
    const nextList =
      category === "All"
        ? TREATMENTS
        : TREATMENTS.filter((t) => t.category === category);
    if (nextList.length > 0 && !nextList.some((t) => t.id === selectedId)) {
      setSelectedId(nextList[0].id);
      setMobileOpenId(nextList[0].id);
    }
  };

  return (
    <section id="treatments" className="scroll-mt-28 bg-[#F7F5F0] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="Treatment Directory"
          title={
            <>
              Specialist treatments, explained{" "}
              <em className="font-normal italic text-[#A68049]">clearly</em>.
            </>
          }
          description="Select any treatment to review who it suits best, what happens during Visit 1, and which specialist leads your care."
        />

        {/* Minimal Underline Filter Tabs */}
        <div className="mt-9 border-b border-[#E2DDD2]">
          <div
            role="tablist"
            aria-label="Filter treatments"
            className="no-scrollbar flex items-center gap-6 overflow-x-auto sm:gap-8"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap pb-3 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "text-[#102828]"
                      : "text-[#5C6664] hover:text-[#132322]"
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="treatments-underline"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[#A68049]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Editorial Split Index (12-col) */}
        <div className="mt-8 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Numbered Vertical Index (5 cols) */}
          <div className="divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] lg:col-span-5">
            {filtered.map((item) => {
              const isSelected = activeTreatment.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full cursor-pointer items-baseline gap-4 px-4 py-4.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#EFEAE0] text-[#102828]"
                      : "bg-transparent text-[#4E5B59] hover:bg-[#EFEAE0]/50 hover:text-[#132322]"
                  }`}
                >
                  <span
                    className={`font-mono-meta shrink-0 text-[11px] tabular-nums transition-colors ${
                      isSelected ? "text-[#8F6A34]" : "text-[#5C6664]"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[15px] font-medium leading-[1.35] ${
                        isSelected ? "text-[#132322]" : "text-[#132322]/85"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="font-mono-meta mt-0.5 block text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                      {item.category}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-opacity ${
                      isSelected ? "bg-[#A68049] opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Editorial Detail Panel (7 cols) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeTreatment.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="border border-[#E2DDD2] bg-white p-8 xl:p-10"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#E2DDD2] pb-4">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#8F6A34]">
                    {activeTreatment.index} · {activeTreatment.category}
                  </span>
                  <span className="font-mono-meta text-[11px] text-[#5C6664]">
                    Pre-booked consultation
                  </span>
                </div>

                <h3 className="font-display mt-6 text-[32px] font-normal leading-[1.14] tracking-[-0.02em] text-[#132322]">
                  {activeTreatment.title}
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                  {activeTreatment.description}
                </p>

                <dl className="mt-8 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2]">
                  <div className="grid grid-cols-12 gap-4 py-4">
                    <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                      Best suited for
                    </dt>
                    <dd className="col-span-8 text-[14px] leading-[1.6] text-[#132322]">
                      {activeTreatment.bestSuitedFor}
                    </dd>
                  </div>
                  <div className="grid grid-cols-12 gap-4 py-4">
                    <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                      On Visit 1
                    </dt>
                    <dd className="col-span-8 text-[14px] leading-[1.6] text-[#132322]">
                      {activeTreatment.visitOne}
                    </dd>
                  </div>
                  <div className="grid grid-cols-12 gap-4 py-4">
                    <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                      Lead Specialist
                    </dt>
                    <dd className="col-span-8">
                      <p className="text-[14px] font-semibold text-[#132322]">
                        {leadDoctor.name}
                      </p>
                      <p className="text-[12.5px] text-[#4E5B59]">
                        {leadDoctor.shortQualification}
                      </p>
                    </dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestTreatment({
                        treatment: activeTreatment.title,
                        doctor: activeTreatment.leadDoctor,
                      })
                    }
                    className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 bg-[#102828] px-6 text-[14px] font-medium text-[#F4F1EA] transition-colors hover:bg-[#1A3A3A]"
                  >
                    <span>Request Slot for This Treatment</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Expandable Accordion Rows */}
        <div className="mt-6 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] lg:hidden">
          {filtered.map((item) => {
            const isOpen = mobileOpenId === item.id;
            const doc =
              DOCTORS.find((d) => d.id === item.leadDoctor) ?? DOCTORS[0];

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpenId((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 py-4 text-left"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono-meta text-[11px] text-[#8F6A34] tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <p className="font-display text-[19px] font-normal leading-[1.2] text-[#132322]">
                        {item.title}
                      </p>
                      <p className="font-mono-meta mt-0.5 text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                        {item.category}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#4E5B59] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#A68049]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mb-5 border border-[#E2DDD2] bg-white p-5">
                        <p className="text-[14px] leading-[1.65] text-[#4E5B59]">
                          {item.description}
                        </p>

                        <dl className="mt-4 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] text-[13px]">
                          <div className="py-3">
                            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                              Best suited for
                            </dt>
                            <dd className="mt-1 text-[#132322]">
                              {item.bestSuitedFor}
                            </dd>
                          </div>
                          <div className="py-3">
                            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                              On Visit 1
                            </dt>
                            <dd className="mt-1 text-[#132322]">{item.visitOne}</dd>
                          </div>
                          <div className="py-3">
                            <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                              Lead Specialist
                            </dt>
                            <dd className="mt-1 font-medium text-[#132322]">
                              {doc.name} ·{" "}
                              <span className="font-normal text-[#4E5B59]">
                                {doc.shortQualification}
                              </span>
                            </dd>
                          </div>
                        </dl>

                        <button
                          type="button"
                          onClick={() =>
                            onRequestTreatment({
                              treatment: item.title,
                              doctor: item.leadDoctor,
                            })
                          }
                          className="mt-4 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 bg-[#102828] px-4 text-[13.5px] font-medium text-[#F4F1EA]"
                        >
                          Request Slot for This Treatment
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
