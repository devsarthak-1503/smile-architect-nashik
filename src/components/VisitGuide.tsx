"use client";

import React from "react";
import { CLINIC_SPECIFICATIONS, VISIT_FLOW_STEPS } from "@/data/clinicData";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

export function VisitGuide() {
  return (
    <section
      id="visit-guide"
      className="scroll-mt-28 border-b border-[#E2DDD2] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: 4-Step Horizontal Numbered Timeline */}
        <EditorialHeading
          eyebrow="Visit Guide"
          title={
            <>
              How your visit{" "}
              <em className="font-normal italic text-[#A68049]">flows</em>.
            </>
          }
          description="Clear stages from your first conversation to long-term retention—planned so you always know what comes next."
        />

        <div className="mt-12 grid gap-8 border-t border-[#E2DDD2] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {VISIT_FLOW_STEPS.map((item, idx) => (
            <FadeIn
              key={item.step}
              delay={idx * 0.05}
              className={`flex flex-col ${
                idx < VISIT_FLOW_STEPS.length - 1
                  ? "lg:border-r lg:border-[#E2DDD2] lg:pr-6"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-meta text-[12px] font-medium text-[#8F6A34] tabular-nums">
                  {item.step}
                </span>
                <span className="h-px flex-1 bg-[#E2DDD2]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-5 text-[21px] font-normal leading-[1.2] tracking-[-0.015em] text-[#132322]">
                {item.title}
              </h3>

              <p className="mt-3 text-[14px] leading-[1.68] text-[#4E5B59]">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Part B: Hospitality-Style 2-Column Hairline Spec List */}
        <div className="mt-16 border-t border-[#E2DDD2] pt-14 lg:mt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeIn className="lg:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#8F6A34]">
                Clinic Comfort &amp; Technology
              </p>
              <h3 className="font-display mt-3 text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#132322] sm:text-[32px]">
                Practical details built around patients.
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4E5B59]">
                Everything at Patil Lane 4 is organized to respect your schedule,
                comfort, and accessibility—whether arriving for a quick checkup or
                bringing family.
              </p>
            </FadeIn>

            <FadeIn delay={0.06} className="lg:col-span-8">
              <dl className="grid gap-x-10 border-t border-[#E2DDD2] sm:grid-cols-2">
                {CLINIC_SPECIFICATIONS.map((spec) => (
                  <div
                    key={spec.label}
                    className="border-b border-[#E2DDD2] py-4.5"
                  >
                    <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-[1.5] text-[#132322]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
