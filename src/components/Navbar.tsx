"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buildWhatsAppUrl, CLINIC_INFO } from "@/data/clinicData";
import { getClinicLiveStatus } from "@/lib/clinicTime";
import { useClinicMinuteBucket } from "@/lib/useClinicClock";
import { BrandLogo } from "./BrandLogo";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Visit Guide", href: "#visit-guide" },
  { label: "Book Visit", href: "#booking" },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const minuteBucket = useClinicMinuteBucket();
  const liveStatus = useMemo(
    () =>
      minuteBucket === null
        ? null
        : getClinicLiveStatus(new Date(minuteBucket * 60_000)),
    [minuteBucket]
  );

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const statusDotClass =
    liveStatus === null
      ? "bg-[#9CA39F]"
      : liveStatus.tone === "open"
        ? "bg-[#166534]"
        : liveStatus.tone === "closing-soon"
          ? "bg-[#A68049]"
          : "bg-[#8C6A4A]";

  const quickWhatsApp = buildWhatsAppUrl(
    "Hello Smile Architect team, I would like to book an appointment."
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD2] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="Smile Architect home"
          className="shrink-0"
        >
          <span className="sm:hidden">
            <BrandLogo compact />
          </span>
          <span className="hidden sm:inline-flex">
            <BrandLogo />
          </span>
        </a>

        {/* Clean 4-link desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#4E5B59] transition-colors hover:text-[#102828]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status + Primary CTA */}
        <div className="flex items-center gap-4">
          <div
            className="hidden items-center gap-2 text-[12px] text-[#4E5B59] xl:flex"
            aria-live="polite"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDotClass}`} />
            <span className="font-mono-meta whitespace-nowrap text-[11px]">
              {liveStatus ? liveStatus.compactLabel : "Mon–Sat · 10–9 IST"}
            </span>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden min-h-[40px] cursor-pointer items-center bg-[#102828] px-4.5 text-[13px] font-medium text-[#F4F1EA] transition-colors hover:bg-[#1A3A3A] sm:inline-flex"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E2DDD2] bg-white text-[#102828] transition-colors hover:border-[#102828] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-width Editorial Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-b border-[#E2DDD2] bg-[#F7F5F0] lg:hidden"
          >
            <div className="px-4 pb-6 pt-3 sm:px-6">
              <div
                className="mb-3 flex items-center gap-2 border-b border-[#E2DDD2] pb-3"
                aria-live="polite"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusDotClass}`} />
                <span className="font-mono-meta text-[11px] text-[#4E5B59]">
                  {liveStatus ? liveStatus.label : CLINIC_INFO.hoursDisplay}
                </span>
              </div>

              <nav aria-label="Mobile" className="divide-y divide-[#E2DDD2]">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center justify-between text-[#132322]"
                  >
                    <span className="font-display text-[22px] font-normal tracking-[-0.015em]">
                      {link.label}
                    </span>
                    <span className="font-mono-meta text-[11px] text-[#8F6A34]">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={CLINIC_INFO.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#102828] bg-transparent px-4 text-[13.5px] font-medium text-[#102828]"
                >
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#166534] px-4 text-[13.5px] font-medium text-white"
                >
                  WhatsApp Front Desk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
