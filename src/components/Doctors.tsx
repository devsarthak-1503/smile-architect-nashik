"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DoctorId, DOCTORS } from "@/data/clinicData";
import { EDITORIAL_EASE, EditorialHeading, FadeIn } from "./MotionPrimitives";

interface DoctorsProps {
  onBookWithDoctor: (doctorId: DoctorId) => void;
}

export function Doctors({ onBookWithDoctor }: DoctorsProps) {
  const [openCerts, setOpenCerts] = useState<Record<string, boolean>>({});
  const [loadedPhotos, setLoadedPhotos] = useState<Record<string, boolean>>({});
  const [missingPhotos, setMissingPhotos] = useState<Record<string, boolean>>({});

  const toggleCert = (id: string) => {
    setOpenCerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="doctors"
      className="scroll-mt-28 border-b border-[#E2DDD2] bg-[#F7F5F0] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="Clinical Leadership"
          title={
            <>
              Two specialists, practicing under one{" "}
              <em className="font-normal italic text-[#A68049]">roof</em>.
            </>
          }
          description="Patients benefit from continuity: complex alignment and bite correction stay with our Chief Orthodontist, while family, pediatric, and restorative visits are led with the same calm thoroughness."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start lg:gap-8">
          {DOCTORS.map((doc, idx) => {
            const isExpanded = Boolean(openCerts[doc.id]);
            const photoLoaded = Boolean(loadedPhotos[doc.id]);
            const photoMissing = Boolean(missingPhotos[doc.id]);
            const focusSummary =
              doc.id === "digvijay"
                ? "Aligners · Braces · Lingual"
                : "RCT · Pediatric · Restorative";

            return (
              <FadeIn key={doc.id} delay={idx * 0.06} className="min-w-0">
                <article className="flex flex-col border border-[#E2DDD2] bg-white p-6 sm:p-8">
                  {/* Aligned Horizontal Header (locked min-height keeps divider hairlines even) */}
                  <div className="flex items-center gap-5 border-b border-[#E2DDD2] pb-6 sm:min-h-[132px]">
                    <div className="shrink-0">
                      {/* 1:1 square frame matching native doctor headshots */}
                      <div className="relative flex h-[88px] w-[88px] items-center justify-center overflow-hidden border border-[#E2DDD2] bg-[#ECE7DC] sm:h-[104px] sm:w-[104px]">
                        {/* Subtle fallback monogram shown until photo loads */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-2 top-2 h-2 w-2 border-l border-t border-[#A68049]/75"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2 top-2 h-2 w-2 border-r border-t border-[#A68049]/75"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l border-[#A68049]/75"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b border-r border-[#A68049]/75"
                        />
                        <span className="font-display text-[30px] font-normal italic tracking-[-0.03em] text-[#102828]/85 sm:text-[34px]">
                          {doc.monogram}
                        </span>

                        {!photoMissing && (
                          <Image
                            src={doc.image}
                            alt={doc.name}
                            fill
                            sizes="104px"
                            unoptimized
                            onLoad={() =>
                              setLoadedPhotos((prev) => ({
                                ...prev,
                                [doc.id]: true,
                              }))
                            }
                            onError={() =>
                              setMissingPhotos((prev) => ({
                                ...prev,
                                [doc.id]: true,
                              }))
                            }
                            className={`object-cover object-top transition-opacity duration-200 ${
                              photoLoaded ? "opacity-100" : "opacity-0"
                            }`}
                          />
                        )}

                        {/* Inner hairline vignette keeps light photo edges crisp */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#102828]/8"
                        />
                      </div>

                      {!photoLoaded && (
                        <p className="font-mono-meta mt-1.5 text-center text-[11px] leading-[1.2] text-[#5C6664]">
                          Clinic photo slot
                        </p>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-mono-meta text-[11px] uppercase leading-[1.35] tracking-[0.11em] text-[#8F6A34]">
                        {doc.role}
                      </p>
                      <h3 className="font-display mt-1 text-[24px] font-normal leading-[1.14] tracking-[-0.02em] text-[#132322] sm:text-[28px]">
                        {doc.name}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-medium leading-[1.4] text-[#4E5B59]">
                        {doc.shortQualification}
                      </p>
                      <p className="font-mono-meta mt-1.5 text-[11px] text-[#5C6664]">
                        Reg. {doc.registration}
                      </p>
                    </div>
                  </div>

                  {/* Bio (equal desktop min-height keeps table hairlines pixel-aligned) */}
                  <div className="mt-6">
                    <p className="text-[14.5px] leading-[1.68] text-[#4E5B59] lg:min-h-[124px]">
                      {doc.bio}
                    </p>

                    {/* Clean Non-Redundant Key-Value Ledger */}
                    <dl className="mt-5 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] text-[13.5px]">
                      <div className="grid grid-cols-12 items-baseline gap-3 py-3">
                        <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                          Focus
                        </dt>
                        <dd className="col-span-8 text-[13.5px] text-[#132322]">
                          {focusSummary}
                        </dd>
                      </div>
                      <div className="grid grid-cols-12 items-baseline gap-3 py-3">
                        <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                          Experience
                        </dt>
                        <dd className="col-span-8 font-medium text-[#132322] tabular-nums">
                          {doc.experience}
                        </dd>
                      </div>
                      <div className="grid grid-cols-12 items-baseline gap-3 py-3">
                        <dt className="font-mono-meta col-span-4 text-[11px] uppercase tracking-[0.1em] text-[#5C6664]">
                          Recognition
                        </dt>
                        <dd className="col-span-8 text-[13.5px] text-[#132322]">
                          {doc.notableLabel}
                        </dd>
                      </div>
                    </dl>

                    {/* Expandable Certifications Disclosure */}
                    <div className="border-b border-[#E2DDD2]">
                      <button
                        type="button"
                        onClick={() => toggleCert(doc.id)}
                        aria-expanded={isExpanded}
                        className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 py-3 text-left text-[13.5px] font-medium text-[#102828] transition-colors hover:text-[#8F6A34]"
                      >
                        <span>Full Certifications &amp; Memberships</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#8F6A34]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3.5 pb-5 pt-1 text-[13.5px] leading-[1.6] text-[#4E5B59]">
                              <div>
                                <p className="font-mono-meta mb-1.5 text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                                  Academic Background
                                </p>
                                <ul className="space-y-1">
                                  {doc.qualifications.map((q) => (
                                    <li key={q} className="text-[#132322]">
                                      — {q}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="font-mono-meta mb-1.5 text-[11px] uppercase tracking-[0.11em] text-[#5C6664]">
                                  Credentials &amp; Tenure
                                </p>
                                <ul className="space-y-1">
                                  {doc.certifications.map((c) => (
                                    <li key={c}>— {c}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Direct Specialist Booking Action */}
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onBookWithDoctor(doc.id)}
                      className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-b border-[#102828] pb-0.5 text-[13.5px] font-medium text-[#102828] transition-colors hover:border-[#8F6A34] hover:text-[#8F6A34]"
                    >
                      <span>Book consultation with {doc.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
