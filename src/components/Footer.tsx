"use client";

import React from "react";
import { buildWhatsAppUrl, CLINIC_INFO } from "@/data/clinicData";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    "Hello Smile Architect team, I would like to book an appointment."
  );

  return (
    <>
      <footer className="bg-[#102828] pb-24 pt-14 text-[#F4F1EA] md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-[#F4F1EA]/12 pb-10 md:grid-cols-3">
            {/* Column 1: Brand */}
            <div>
              <BrandLogo tone="light" />
              <p className="mt-4 max-w-xs text-[13.5px] leading-[1.65] text-[#F4F1EA]/70">
                Orthodontic precision and calm family dental care near Vidya Vikas
                Circle, Patil Colony, Nashik since 2011.
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#D4BC91]">
                Navigate
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#F4F1EA]/75">
                <li>
                  <a
                    href="#treatments"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Treatments
                  </a>
                </li>
                <li>
                  <a
                    href="#planner"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    First-Visit Planner
                  </a>
                </li>
                <li>
                  <a
                    href="#doctors"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Doctors
                  </a>
                </li>
                <li>
                  <a
                    href="#visit-guide"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Visit Guide
                  </a>
                </li>
                <li>
                  <a
                    href="#booking"
                    className="transition-colors hover:text-[#F4F1EA]"
                  >
                    Book Visit
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#D4BC91]">
                Practice
              </p>
              <address className="mt-4 space-y-1 not-italic text-[13.5px] leading-[1.65] text-[#F4F1EA]/80">
                <p>{CLINIC_INFO.addressLine1}</p>
                <p>{CLINIC_INFO.addressLine2}</p>
                <p>{CLINIC_INFO.cityStatePin}</p>
              </address>
              <div className="mt-3 space-y-2 text-[13.5px]">
                <p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-mono-meta text-[#F4F1EA] underline decoration-[#F4F1EA]/30 underline-offset-4 hover:decoration-[#D4BC91]"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#D4BC91] underline decoration-[#D4BC91]/35 underline-offset-4 transition-colors hover:text-[#F4F1EA] hover:decoration-[#F4F1EA]"
                  >
                    WhatsApp Clinic →
                  </a>
                </p>
              </div>
              <p className="font-mono-meta mt-3 text-[11px] text-[#F4F1EA]/65">
                {CLINIC_INFO.hoursDisplay} · {CLINIC_INFO.sundayNote}
              </p>
            </div>
          </div>

          <div className="pt-6 text-[12px] text-[#F4F1EA]/55">
            {CLINIC_INFO.name} · Nashik
          </div>
        </div>
      </footer>

      {/* Fixed Mobile Sticky Bottom Action Bar */}
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2DDD2] bg-[#F7F5F0]/98 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center border border-[#102828] bg-white px-2 text-[13px] font-medium text-[#102828]"
          >
            Call Clinic
          </a>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center bg-[#166534] px-2 text-[13px] font-medium text-white"
          >
            Book WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
