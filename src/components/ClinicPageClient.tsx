"use client";

import React, { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { DoctorId, DoctorPreference, TREATMENTS } from "@/data/clinicData";
import { TimeSlotId } from "@/lib/clinicTime";
import { PreviewRibbon } from "./PreviewRibbon";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ProofStrip } from "./ProofStrip";
import { Treatments } from "./Treatments";
import { SmilePlanner } from "./SmilePlanner";
import { Doctors } from "./Doctors";
import { VisitGuide } from "./VisitGuide";
import { PatientStories } from "./PatientStories";
import { BookingSection } from "./BookingSection";
import { Footer } from "./Footer";

export function ClinicPageClient() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    TREATMENTS[0].title
  );
  const [preferredDoctor, setPreferredDoctor] =
    useState<DoctorPreference>("digvijay");
  const [selectedDayIso, setSelectedDayIso] = useState<string>("");
  const [selectedSlotId, setSelectedSlotId] = useState<TimeSlotId>("morning");

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const syncBookingAndScroll = useCallback(
    (payload: { treatment?: string; doctor?: DoctorPreference }) => {
      if (payload.treatment) setSelectedTreatment(payload.treatment);
      if (payload.doctor) setPreferredDoctor(payload.doctor);
      scrollToSection("booking");
    },
    [scrollToSection]
  );

  const handleBookWithDoctor = useCallback(
    (doctorId: DoctorId) => {
      syncBookingAndScroll({
        doctor: doctorId,
        treatment:
          doctorId === "digvijay"
            ? "Clear Aligners & Invisible Braces"
            : "Root Canal Treatment (RCT)",
      });
    },
    [syncBookingAndScroll]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F7F5F0]">
        <PreviewRibbon />
        <Navbar onBookClick={() => scrollToSection("booking")} />

        <main className="flex-1">
          <Hero
            onBookAppointment={() => scrollToSection("booking")}
            onStartVisitGuide={() => scrollToSection("planner")}
          />

          <ProofStrip />

          <Treatments
            onRequestTreatment={({ treatment, doctor }) =>
              syncBookingAndScroll({ treatment, doctor })
            }
          />

          <SmilePlanner
            onFillScheduler={({ treatment, doctor }) =>
              syncBookingAndScroll({ treatment, doctor })
            }
          />

          <Doctors onBookWithDoctor={handleBookWithDoctor} />

          <VisitGuide />

          <PatientStories />

          <BookingSection
            selectedTreatment={selectedTreatment}
            onChangeTreatment={setSelectedTreatment}
            preferredDoctor={preferredDoctor}
            onChangeDoctor={setPreferredDoctor}
            selectedDayIso={selectedDayIso}
            onChangeDayIso={setSelectedDayIso}
            selectedSlotId={selectedSlotId}
            onChangeSlotId={setSelectedSlotId}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
