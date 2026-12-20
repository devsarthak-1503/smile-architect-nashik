"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, CLINIC_INFO } from "@/data/clinicData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface HeroProps {
  onBookAppointment: () => void;
  onStartVisitGuide: () => void;
}

export function Hero({ onBookAppointment, onStartVisitGuide }: HeroProps) {
  const directWhatsAppUrl = buildWhatsAppUrl(
    "Hello Smile Architect team, I would like to inquire about an appointment slot in Nashik."
  );

  const ledgerRows = [
    {
      label: "Lead Orthodontist",
      value: "Dr. Digvijay Patil",
      meta: "BDS (MUHS) · MDS (Manipal)",
    },
    {
      label: "Family & Restorative",
      value: "Dr. Shweta Patil",
      meta: "BDS (MUHS, 2013) · 99% Recommended",
    },
    {
      label: "Clinic Hours",
      value: "Mon–Sat, 10:00 AM – 9:00 PM",
      meta: "Sunday Closed · Pre-booked preferred",
    },
    {
      label: "Location",
      value: "Patil Lane 4, Patil Colony",
      meta: "Near Vidya Vikas Circle, Nashik",
    },
  ];

  return (
    <section
      id="top"
      className="bg-[#F7F5F0] pt-10 pb-12 lg:pt-14 lg:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7 lg:pt-2">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#5C6664]"
            >
              Orthodontics &amp; Family Dentistry · Patil Colony, Nashik
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05, ease: EDITORIAL_EASE }}
              className="font-display mt-4 text-[36px] font-normal leading-[1.06] tracking-[-0.028em] text-[#132322] sm:text-[52px] lg:text-[58px]"
            >
              Thoughtful orthodontics, planned around{" "}
              <em className="font-normal italic text-[#A68049]">your</em> smile.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-xl text-[15.5px] leading-[1.65] text-[#4E5B59] sm:text-[16.5px]"
            >
              Led by Dr. Digvijay Patil (MDS, Manipal) and Dr. Shweta Patil —
              combining 19+ years of orthodontic precision with gentle family dental
              care near Vidya Vikas Circle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-col gap-3.5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#102828] px-7 text-[14.5px] font-medium text-[#F4F1EA] transition-colors hover:bg-[#1A3A3A]"
                >
                  Book Appointment
                </button>

                <button
                  type="button"
                  onClick={onStartVisitGuide}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-[#102828] bg-transparent px-6 text-[14.5px] font-medium text-[#102828] transition-colors hover:bg-[#EFEAE0]"
                >
                  30-Sec Visit Guide
                </button>
              </div>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] w-fit items-center gap-2 border-b border-[#132322]/30 pb-0.5 text-[13.5px] font-medium text-[#132322] transition-colors hover:border-[#166534] hover:text-[#166534]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#166534]" />
                <span>Direct WhatsApp ({CLINIC_INFO.phoneDisplay})</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Appointment Ledger Card (5 cols) */}
          <motion.aside
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12, ease: EDITORIAL_EASE }}
            aria-label="Clinic summary ledger"
            className="border border-[#E2DDD2] bg-white p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD2] pb-3.5">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#5C6664]">
                At a Glance
              </span>
              <span className="font-mono-meta inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8F6A34] tabular-nums">
                <span aria-hidden="true" className="text-[#A68049]">
                  ★
                </span>
                <span>
                  {CLINIC_INFO.ratings.googleRating} ·{" "}
                  {CLINIC_INFO.ratings.googleReviews} Google Reviews
                </span>
              </span>
            </div>

            <dl className="divide-y divide-[#E2DDD2]">
              {ledgerRows.map((row) => (
                <div key={row.label} className="py-3.5">
                  <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#5C6664]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#132322]">
                    {row.value}
                  </dd>
                  <dd className="mt-0.5 text-[12.5px] text-[#4E5B59]">{row.meta}</dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-[#E2DDD2] pt-4">
              <button
                type="button"
                onClick={onBookAppointment}
                className="group inline-flex min-h-[42px] w-full cursor-pointer items-center justify-between text-[13.5px] font-medium text-[#102828] transition-colors hover:text-[#8F6A34]"
              >
                <span>Check Next Open Slot</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
