"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  AGE_GROUPS,
  AgeGroupId,
  buildWhatsAppUrl,
  DoctorId,
  DOCTORS,
  PLANNER_GOALS,
  PlannerGoal,
} from "@/data/clinicData";
import { EDITORIAL_EASE, EditorialHeading } from "./MotionPrimitives";

interface SmilePlannerProps {
  onFillScheduler: (payload: { treatment: string; doctor: DoctorId }) => void;
}

const STEPS = [
  { id: 1, index: "01", label: "Primary Concern" },
  { id: 2, index: "02", label: "Age & Specialist" },
  { id: 3, index: "03", label: "Preparation Sheet" },
] as const;

export function SmilePlanner({ onFillScheduler }: SmilePlannerProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [goalId, setGoalId] = useState<string>(PLANNER_GOALS[1].id);
  const [ageId, setAgeId] = useState<AgeGroupId>("adult");
  const [doctorId, setDoctorId] = useState<DoctorId>(
    PLANNER_GOALS[1].recommendedDoctor
  );

  const selectedGoal = useMemo(
    () => PLANNER_GOALS.find((g) => g.id === goalId) ?? PLANNER_GOALS[0],
    [goalId]
  );

  const selectedAge = useMemo(
    () => AGE_GROUPS.find((a) => a.id === ageId) ?? AGE_GROUPS[2],
    [ageId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0],
    [doctorId]
  );

  const recommendedDoctor = useMemo(
    () =>
      DOCTORS.find((d) => d.id === selectedGoal.recommendedDoctor) ?? DOCTORS[0],
    [selectedGoal]
  );

  const handleGoalSelect = (goal: PlannerGoal) => {
    setGoalId(goal.id);
    setDoctorId(goal.recommendedDoctor);
  };

  const whatsappNote = [
    "Hello Smile Architect team, I prepared a Visit-1 consultation note:",
    "",
    `Concern: ${selectedGoal.label}`,
    `Patient Age Group: ${selectedAge.label} (${selectedAge.range} yrs)`,
    `Preferred Specialist: ${selectedDoctor.name}`,
    "",
    "Please share your next available pre-booked consultation slot.",
  ].join("\n");

  const whatsappHref = buildWhatsAppUrl(whatsappNote);

  return (
    <section
      id="planner"
      className="scroll-mt-28 bg-[#102828] py-16 text-[#F4F1EA] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          tone="dark"
          eyebrow="Interactive First-Visit Consultation Planner"
          title={
            <>
              Prepare for Visit 1 in under a{" "}
              <em className="font-normal italic text-[#C8AD7F]">minute</em>.
            </>
          }
          description="Outline what brings you in and receive a concise preparation sheet showing who you will meet, what imaging may be performed, and how to book ahead."
        />

        {/* Step Indicator Row */}
        <div className="mt-10 grid grid-cols-3 border-y border-[#F4F1EA]/15">
          {STEPS.map((item) => {
            const active = step === item.id;
            const done = step > item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id)}
                aria-current={active ? "step" : undefined}
                className={`relative flex cursor-pointer items-center gap-2.5 px-2 py-4 text-left transition-colors sm:px-4 ${
                  active ? "text-[#F4F1EA]" : "text-[#F4F1EA]/55 hover:text-[#F4F1EA]/85"
                }`}
              >
                <span
                  className={`font-mono-meta text-[11px] tabular-nums ${
                    active || done ? "text-[#C8AD7F]" : "text-[#F4F1EA]/45"
                  }`}
                >
                  {done ? "✓" : item.index}
                </span>
                <span className="truncate text-[12px] font-medium sm:text-[13.5px]">
                  {item.label}
                </span>
                {active && (
                  <motion.span
                    layoutId="pine-planner-line"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#C8AD7F]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="pt-8 sm:pt-10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="pine-step-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#F4F1EA]/70">
                  Step 01 — Select your primary concern
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {PLANNER_GOALS.map((goal) => {
                    const active = goalId === goal.id;
                    return (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => handleGoalSelect(goal)}
                        className={`flex min-h-[104px] cursor-pointer flex-col items-start justify-between border p-5 text-left transition-colors ${
                          active
                            ? "border-[#C8AD7F] bg-[#163636] text-[#F4F1EA]"
                            : "border-[#F4F1EA]/18 bg-transparent text-[#F4F1EA]/85 hover:border-[#F4F1EA]/40"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={`font-mono-meta text-[11px] tabular-nums ${
                              active ? "text-[#C8AD7F]" : "text-[#F4F1EA]/45"
                            }`}
                          >
                            {goal.index}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#C8AD7F]" />}
                        </div>
                        <div className="mt-4">
                          <p className="text-[15.5px] font-medium leading-[1.3]">
                            {goal.label}
                          </p>
                          <p className="mt-1 text-[12.5px] text-[#F4F1EA]/65">
                            {goal.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#F4F1EA]/15 pt-6 sm:flex-row sm:items-center">
                  <p className="text-[13px] text-[#F4F1EA]/70">
                    Selected:{" "}
                    <span className="font-medium text-[#F4F1EA]">
                      {selectedGoal.label}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#F4F1EA] px-6 text-[14px] font-medium text-[#102828] transition-colors hover:bg-white sm:w-auto"
                  >
                    Continue to Age &amp; Specialist
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="pine-step-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#F4F1EA]/70">
                    Step 02 — Patient age group
                  </p>
                  <div className="mt-4 grid grid-cols-3 border border-[#F4F1EA]/20 sm:max-w-md">
                    {AGE_GROUPS.map((group) => {
                      const active = ageId === group.id;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          onClick={() => setAgeId(group.id)}
                          className={`min-h-[54px] cursor-pointer border-r border-[#F4F1EA]/20 px-3 py-2.5 text-center transition-colors last:border-r-0 ${
                            active
                              ? "bg-[#F4F1EA] text-[#102828]"
                              : "bg-transparent text-[#F4F1EA]/80 hover:bg-[#163636]"
                          }`}
                        >
                          <span className="block text-[13.5px] font-medium">
                            {group.label}
                          </span>
                          <span
                            className={`font-mono-meta block text-[11px] ${
                              active ? "text-[#4E5B59]" : "text-[#F4F1EA]/60"
                            }`}
                          >
                            {group.range} yrs
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-9">
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#F4F1EA]/70">
                    Recommended specialist (editable)
                  </p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {DOCTORS.map((doc) => {
                      const active = doctorId === doc.id;
                      const isMatch = recommendedDoctor.id === doc.id;

                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setDoctorId(doc.id)}
                          className={`cursor-pointer border p-6 text-left transition-colors ${
                            active
                              ? "border-[#C8AD7F] bg-[#163636]"
                              : "border-[#F4F1EA]/18 bg-transparent hover:border-[#F4F1EA]/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-display text-[22px] font-normal text-[#F4F1EA]">
                                {doc.name}
                              </p>
                              <p className="mt-1 text-[13px] text-[#F4F1EA]/70">
                                {doc.shortQualification}
                              </p>
                            </div>
                            <span className="font-mono-meta shrink-0 text-[11px] text-[#D4BC91]">
                              {active ? "Selected" : "Choose"}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#F4F1EA]/12 pt-3 font-mono-meta text-[11px] text-[#F4F1EA]/70">
                            <span>{doc.registration}</span>
                            <span>{doc.experience}</span>
                            {isMatch && (
                              <span className="text-[#C8AD7F]">
                                Matched to concern
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#F4F1EA]/15 pt-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 border border-[#F4F1EA]/25 px-5 text-[14px] font-medium text-[#F4F1EA] transition-colors hover:border-[#F4F1EA]/60"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 bg-[#F4F1EA] px-6 text-[14px] font-medium text-[#102828] transition-colors hover:bg-white"
                  >
                    View Visit-1 Preparation Sheet
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="pine-step-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                {/* Visit-1 Preparation Sheet — crisp porcelain-white editorial document */}
                <div className="border border-[#E2DDD2] bg-[#F7F5F0] p-6 text-[#132322] sm:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DDD2] pb-5">
                    <div>
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#8F6A34]">
                        Visit-1 Preparation Sheet
                      </p>
                      <h3 className="font-display mt-2 text-[26px] font-normal leading-[1.15] text-[#132322] sm:text-[32px]">
                        {selectedGoal.label}
                      </h3>
                      <p className="font-mono-meta mt-1.5 text-[11px] text-[#5C6664]">
                        PATIENT PROFILE: {selectedAge.label.toUpperCase()} (
                        {selectedAge.range} YRS)
                      </p>
                    </div>

                    <div className="border-l border-[#E2DDD2] pl-4 sm:text-right sm:border-l-0 sm:pl-0">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                        Assigned Specialist
                      </p>
                      <p className="mt-1 text-[16px] font-semibold text-[#132322]">
                        {selectedDoctor.name}
                      </p>
                      <p className="font-mono-meta text-[11px] text-[#4E5B59]">
                        {selectedDoctor.registration} · {selectedDoctor.experience}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                        Visit-1 Clinical Sequence
                      </p>
                      <ol className="mt-3 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2]">
                        {selectedGoal.visitOneSteps.map((text, idx) => (
                          <li key={text} className="flex items-baseline gap-4 py-3.5">
                            <span className="font-mono-meta text-[11px] text-[#8F6A34]">
                              0{idx + 1}
                            </span>
                            <span className="text-[14.5px] leading-[1.55] text-[#132322]">
                              {text}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="space-y-5 lg:col-span-5">
                      <div>
                        <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                          Why this specialist
                        </p>
                        <p className="mt-2 text-[14px] leading-[1.6] text-[#4E5B59]">
                          {selectedGoal.matchReason}
                        </p>
                      </div>
                      <div className="border-t border-[#E2DDD2] pt-4">
                        <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                          Scheduling note
                        </p>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5B59]">
                          Pre-booked appointments keep your waiting time minimal.
                          Bring any prior dental X-rays if you have them; in-house
                          imaging is available when needed.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-[#E2DDD2] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-[#4E5B59] transition-colors hover:text-[#132322]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Edit selections
                    </button>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button
                        type="button"
                        onClick={() =>
                          onFillScheduler({
                            treatment: selectedGoal.treatmentSync,
                            doctor: doctorId,
                          })
                        }
                        className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-[#102828] px-5 text-[13.5px] font-medium text-[#102828] transition-colors hover:bg-[#EFEAE0]"
                      >
                        Choose Date &amp; Time →
                      </button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center bg-[#166534] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#14532D]"
                      >
                        Send Consultation Note on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
