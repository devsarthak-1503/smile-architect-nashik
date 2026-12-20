"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Copy, MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  DoctorPreference,
  DOCTORS,
  FAQ_ITEMS,
  TREATMENTS,
} from "@/data/clinicData";
import {
  CLINIC_TIME_SLOTS,
  getClinicLiveStatus,
  getFirstAvailableSlot,
  getNextWorkingDays,
  isSlotDisabledForDate,
  normalizeIndianPhone,
  TimeSlotId,
} from "@/lib/clinicTime";
import { useClinicMinuteBucket } from "@/lib/useClinicClock";
import { EDITORIAL_EASE, EditorialHeading, FadeIn } from "./MotionPrimitives";

interface BookingSectionProps {
  selectedTreatment: string;
  onChangeTreatment: (treatment: string) => void;
  preferredDoctor: DoctorPreference;
  onChangeDoctor: (doctor: DoctorPreference) => void;
  selectedDayIso: string;
  onChangeDayIso: (isoDate: string) => void;
  selectedSlotId: TimeSlotId;
  onChangeSlotId: (slotId: TimeSlotId) => void;
}

const DOCTOR_CHOICES: { id: DoctorPreference; label: string }[] = [
  { id: "digvijay", label: "Dr. Digvijay Patil" },
  { id: "shweta", label: "Dr. Shweta Patil" },
  { id: "either", label: "Either Specialist" },
];

export function BookingSection({
  selectedTreatment,
  onChangeTreatment,
  preferredDoctor,
  onChangeDoctor,
  selectedDayIso,
  onChangeDayIso,
  selectedSlotId,
  onChangeSlotId,
}: BookingSectionProps) {
  const minuteBucket = useClinicMinuteBucket();
  const nowDate = useMemo(
    () => (minuteBucket === null ? null : new Date(minuteBucket * 60_000)),
    [minuteBucket]
  );

  const liveStatus = useMemo(
    () => (nowDate === null ? null : getClinicLiveStatus(nowDate)),
    [nowDate]
  );

  const workingDays = useMemo(
    () => (nowDate === null ? [] : getNextWorkingDays(6, nowDate)),
    [nowDate]
  );

  const activeDayIso = useMemo(() => {
    if (workingDays.length === 0) return "";
    if (workingDays.some((d) => d.isoDate === selectedDayIso)) {
      return selectedDayIso;
    }
    return workingDays[0].isoDate;
  }, [workingDays, selectedDayIso]);

  const activeDay = useMemo(
    () => workingDays.find((d) => d.isoDate === activeDayIso) ?? workingDays[0],
    [workingDays, activeDayIso]
  );

  const activeSlot = useMemo(() => {
    const requested =
      CLINIC_TIME_SLOTS.find((s) => s.id === selectedSlotId) ??
      CLINIC_TIME_SLOTS[0];
    if (nowDate === null || !activeDayIso) return requested;
    if (isSlotDisabledForDate(activeDayIso, requested.id, nowDate)) {
      return getFirstAvailableSlot(activeDayIso, nowDate);
    }
    return requested;
  }, [activeDayIso, nowDate, selectedSlotId]);

  const [patientName, setPatientName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [nameError, setNameError] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const normalizedPhone = useMemo(
    () => normalizeIndianPhone(phoneInput),
    [phoneInput]
  );

  const doctorLabel = useMemo(() => {
    if (preferredDoctor === "either") return "Either Specialist";
    return (
      DOCTORS.find((d) => d.id === preferredDoctor)?.name ?? "Dr. Digvijay Patil"
    );
  }, [preferredDoctor]);

  const requestSummary = useMemo(() => {
    const dayText = activeDay
      ? `${activeDay.weekdayFull}, ${activeDay.dayNumber} ${activeDay.monthShort}${activeDay.isToday ? " (Today)" : activeDay.isTomorrow ? " (Tomorrow)" : ""}`
      : "Next open clinic day";

    const phoneText = normalizedPhone.isEmpty
      ? "Not provided"
      : normalizedPhone.formatted;

    return [
      "Smile Architect — Appointment Request",
      `Patient Name: ${patientName.trim() || "(Name pending)"}`,
      `Phone: ${phoneText}`,
      `Treatment: ${selectedTreatment}`,
      `Preferred Specialist: ${doctorLabel}`,
      `Preferred Day: ${dayText}`,
      `Session Window: ${activeSlot.period} (${activeSlot.label})`,
    ].join("\n");
  }, [
    activeDay,
    activeSlot,
    doctorLabel,
    normalizedPhone,
    patientName,
    selectedTreatment,
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Smile Architect team, I would like to request an appointment slot:\n\n${requestSummary}\n\nPlease confirm availability.`
  );

  const handleCopy = async () => {
    if (!patientName.trim()) {
      setNameError(true);
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(requestSummary);
      } else {
        const el = document.createElement("textarea");
        el.value = requestSummary;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.focus();
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!patientName.trim()) {
      e.preventDefault();
      setNameError(true);
      const input = document.getElementById("scheduler-name");
      if (input) {
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(() => input.focus(), 180);
      }
      return;
    }
    setNameError(false);
  };

  const handlePhoneBlur = () => {
    setPhoneTouched(true);
    if (normalizedPhone.isValid && !normalizedPhone.isEmpty) {
      setPhoneInput(normalizedPhone.formatted);
    }
  };

  const statusDotClass =
    liveStatus === null
      ? "bg-[#9CA39F]"
      : liveStatus.tone === "open"
        ? "bg-[#166534]"
        : liveStatus.tone === "closing-soon"
          ? "bg-[#A68049]"
          : "bg-[#8C6A4A]";

  return (
    <section
      id="booking"
      className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="Schedule & Location"
          title={
            <>
              Request a slot,{" "}
              <em className="font-normal italic text-[#A68049]">directly</em>.
            </>
          }
          description="Pick an open working day and preferred session window below. We confirm pre-booked appointments through WhatsApp or phone to keep waiting minimal."
        />

        {/* Two-Column Desktop Split: 7 cols Scheduler + 5 cols Real Map & Details */}
        <div className="mt-11 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Smart Scheduler (7 cols) */}
          <FadeIn className="lg:col-span-7">
            <div className="border border-[#E2DDD2] bg-white p-5 sm:p-8 lg:p-9">
              {/* Live 5-State IST Status Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD2] pb-5">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#5C6664]">
                  Appointment Request
                </span>
                <span
                  aria-live="polite"
                  className="inline-flex items-center gap-2 font-mono-meta text-[11px] text-[#132322]"
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusDotClass}`}
                  />
                  <span>
                    {liveStatus ? liveStatus.label : CLINIC_INFO.hoursDisplay}
                  </span>
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {/* Patient Name & Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="scheduler-name"
                      className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]"
                    >
                      Patient Name <span className="text-[#8F6A34]">*</span>
                    </label>
                    <input
                      id="scheduler-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (nameError && e.target.value.trim()) {
                          setNameError(false);
                        }
                      }}
                      placeholder="Full name"
                      aria-invalid={nameError}
                      aria-describedby={nameError ? "scheduler-name-error" : undefined}
                      className={`min-h-[48px] w-full border px-3.5 text-[14.5px] text-[#132322] placeholder:text-[#76807E] transition-colors focus:border-[#102828] focus:bg-white focus:outline-none ${
                        nameError
                          ? "border-[#A68049] bg-[#FAF4E8]"
                          : "border-[#E2DDD2] bg-[#F7F5F0]/55"
                      }`}
                    />
                    {nameError && (
                      <p
                        id="scheduler-name-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-[#7F5F32]"
                      >
                        Please enter your name so the clinic can confirm your slot.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="scheduler-phone"
                      className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]"
                    >
                      Phone Number{" "}
                      <span className="text-[#5C6664]">(Optional)</span>
                    </label>
                    <input
                      id="scheduler-phone"
                      type="tel"
                      inputMode="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      onBlur={handlePhoneBlur}
                      placeholder="+91 98XXX XXXXX"
                      className="min-h-[48px] w-full border border-[#E2DDD2] bg-[#F7F5F0]/55 px-3.5 text-[14.5px] text-[#132322] placeholder:text-[#76807E] transition-colors focus:border-[#102828] focus:bg-white focus:outline-none tabular-nums"
                    />
                    {phoneTouched &&
                      !normalizedPhone.isEmpty &&
                      !normalizedPhone.isValid && (
                        <p className="mt-1.5 text-[12px] text-[#7F5F32]">
                          Enter a 10-digit Indian mobile number (spaces, 0, or
                          +91 are accepted).
                        </p>
                      )}
                  </div>
                </div>

                {/* Synced Treatment Dropdown */}
                <div>
                  <label
                    htmlFor="scheduler-treatment"
                    className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]"
                  >
                    Treatment Focus
                  </label>
                  <select
                    id="scheduler-treatment"
                    value={selectedTreatment}
                    onChange={(e) => onChangeTreatment(e.target.value)}
                    className="min-h-[48px] w-full cursor-pointer border border-[#E2DDD2] bg-[#F7F5F0]/55 px-3.5 text-[14.5px] text-[#132322] transition-colors focus:border-[#102828] focus:bg-white focus:outline-none"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title} — {t.category}
                      </option>
                    ))}
                    <option value="Routine Checkup & Consultation">
                      Routine Checkup &amp; Consultation
                    </option>
                  </select>
                </div>

                {/* Preferred Doctor Toggle */}
                <div>
                  <p className="font-mono-meta mb-2 block text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]">
                    Preferred Doctor
                  </p>
                  <div className="grid grid-cols-1 border border-[#E2DDD2] sm:grid-cols-3">
                    {DOCTOR_CHOICES.map((choice, idx) => {
                      const active = preferredDoctor === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => onChangeDoctor(choice.id)}
                          className={`min-h-[46px] cursor-pointer px-3 text-[13.5px] font-medium transition-colors ${
                            idx > 0
                              ? "border-t border-[#E2DDD2] sm:border-l sm:border-t-0"
                              : ""
                          } ${
                            active
                              ? "bg-[#102828] text-[#F4F1EA]"
                              : "bg-white text-[#4E5B59] hover:bg-[#EFEAE0]/60 hover:text-[#132322]"
                          }`}
                        >
                          {choice.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Open Working Days Strip (Strict IST, Sundays Skipped) */}
                <div>
                  <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]">
                      Select Open Day
                    </p>
                    <p className="font-mono-meta text-[11px] text-[#5C6664]">
                      Sundays closed — next 6 open clinic days
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {workingDays.length > 0
                      ? workingDays.map((day) => {
                          const active = activeDayIso === day.isoDate;
                          const microTag = day.isToday
                            ? "Today"
                            : day.isTomorrow
                              ? "Tmrw"
                              : null;

                          return (
                            <button
                              key={day.isoDate}
                              type="button"
                              onClick={() => {
                                onChangeDayIso(day.isoDate);
                                if (nowDate) {
                                  const nextSlot = getFirstAvailableSlot(
                                    day.isoDate,
                                    nowDate
                                  );
                                  if (
                                    isSlotDisabledForDate(
                                      day.isoDate,
                                      selectedSlotId,
                                      nowDate
                                    )
                                  ) {
                                    onChangeSlotId(nextSlot.id);
                                  }
                                }
                              }}
                              className={`flex min-h-[78px] cursor-pointer flex-col items-center justify-center border px-1.5 py-2 text-center transition-colors tabular-nums ${
                                active
                                  ? "border-[#102828] bg-[#102828] text-[#F4F1EA]"
                                  : "border-[#E2DDD2] bg-[#F7F5F0]/55 text-[#132322] hover:border-[#102828]"
                              }`}
                            >
                              <span
                                className={`font-mono-meta text-[11px] font-medium uppercase leading-none tracking-[0.06em] ${
                                  active ? "text-[#D4BC91]" : "text-[#5C6664]"
                                }`}
                              >
                                {day.weekdayShort}
                              </span>
                              <span className="font-display mt-1 text-[21px] font-normal leading-none">
                                {day.dayNumber}
                              </span>
                              <span
                                className={`font-mono-meta mt-1 text-[11px] leading-none ${
                                  active ? "text-[#F4F1EA]/80" : "text-[#5C6664]"
                                }`}
                              >
                                {day.monthShort}
                              </span>
                              {microTag && (
                                <span
                                  className={`font-mono-meta mt-1 text-[11px] leading-none ${
                                    active ? "text-[#D4BC91]" : "text-[#8F6A34]"
                                  }`}
                                >
                                  {microTag}
                                </span>
                              )}
                            </button>
                          );
                        })
                      : Array.from({ length: 6 }).map((_, idx) => (
                          <div
                            key={idx}
                            className="h-[78px] border border-[#E2DDD2] bg-[#F7F5F0]/60"
                          />
                        ))}
                  </div>
                </div>

                {/* Session Window Selector with Smart Past-Slot Blocking */}
                <div>
                  <p className="font-mono-meta mb-2.5 text-[11px] uppercase tracking-[0.11em] text-[#4E5B59]">
                    Preferred Session Window (IST)
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {CLINIC_TIME_SLOTS.map((slot) => {
                      const disabled =
                        nowDate !== null &&
                        activeDayIso !== "" &&
                        isSlotDisabledForDate(activeDayIso, slot.id, nowDate);
                      const active = !disabled && activeSlot.id === slot.id;

                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => onChangeSlotId(slot.id)}
                          className={`flex min-h-[62px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-colors tabular-nums ${
                            disabled
                              ? "cursor-not-allowed border-[#E2DDD2] bg-[#F7F5F0] text-[#7D8583]"
                              : active
                                ? "cursor-pointer border-[#A68049] bg-[#EFEAE0] text-[#132322]"
                                : "cursor-pointer border-[#E2DDD2] bg-white text-[#132322] hover:border-[#102828]"
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-2 text-[13px] font-semibold">
                            <span>{slot.period}</span>
                            {disabled && (
                              <span className="font-mono-meta text-[11px] uppercase tracking-[0.04em] text-[#5C6664]">
                                Passed
                              </span>
                            )}
                          </span>
                          <span
                            className={`font-mono-meta mt-0.5 text-[11px] ${
                              disabled ? "text-[#7D8583]" : "text-[#4E5B59]"
                            }`}
                          >
                            {slot.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 border-t border-[#E2DDD2] pt-6 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#166534] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#14532D] sm:flex-[1.6]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Confirm Appointment on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 border border-[#102828] bg-white px-5 text-[13.5px] font-medium text-[#102828] transition-colors hover:bg-[#EFEAE0]/65 sm:flex-[0.9]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#166534]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[12.5px] text-[#5C6664]">
                  No online payment required. Pre-booked slots help keep your
                  waiting time minimal.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Real Embedded Google Map & Clinic Info (5 cols) */}
          <FadeIn delay={0.08} className="lg:col-span-5">
            <aside className="overflow-hidden border border-[#E2DDD2] bg-[#F7F5F0]">
              <div className="h-[260px] w-full border-b border-[#E2DDD2] bg-[#ECE7DC]">
                <iframe
                  title="Smile Architect Orthodontic Center & Dental Clinic location map"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-[260px] w-full"
                />
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.13em] text-[#8F6A34]">
                  Clinic Location
                </p>
                <h3 className="font-display mt-2 text-[24px] font-normal leading-[1.2] text-[#132322]">
                  {CLINIC_INFO.shortName}, Nashik
                </h3>

                <address className="mt-4 space-y-0.5 not-italic text-[14.5px] leading-[1.6] text-[#4E5B59]">
                  <p className="font-medium text-[#132322]">
                    {CLINIC_INFO.addressLine1}
                  </p>
                  <p>{CLINIC_INFO.addressLine2}</p>
                  <p>{CLINIC_INFO.cityStatePin}</p>
                </address>

                <dl className="mt-5 divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] text-[13.5px]">
                  <div className="flex items-center justify-between gap-3 py-3">
                    <dt className="text-[#4E5B59]">Mon – Sat</dt>
                    <dd className="font-mono-meta text-[12px] text-[#132322] tabular-nums">
                      10:00 AM – 9:00 PM
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3">
                    <dt className="text-[#4E5B59]">Sunday</dt>
                    <dd className="font-mono-meta text-[12px] text-[#7F5F32]">
                      Closed
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-3">
                    <dt className="text-[#4E5B59]">Front Desk</dt>
                    <dd>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-mono-meta text-[12.5px] font-medium text-[#102828] underline decoration-[#E2DDD2] underline-offset-4 hover:decoration-[#102828]"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>

                <a
                  href={CLINIC_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#102828] pb-0.5 text-[13.5px] font-medium text-[#102828] transition-colors hover:border-[#8F6A34] hover:text-[#8F6A34]"
                >
                  <span>Get Directions in Google Maps</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </aside>
          </FadeIn>
        </div>

        {/* Clean 5-Question Hairline FAQ Accordion Directly Below */}
        <div
          id="faq"
          className="scroll-mt-28 mt-16 border-t border-[#E2DDD2] pt-14 lg:mt-20"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <FadeIn className="lg:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#8F6A34]">
                Frequently Asked
              </p>
              <h3 className="font-display mt-3 text-[28px] font-normal leading-[1.15] text-[#132322] sm:text-[32px]">
                Common questions before a first visit.
              </h3>
            </FadeIn>

            <FadeIn delay={0.05} className="lg:col-span-8">
              <div className="divide-y divide-[#E2DDD2] border-y border-[#E2DDD2]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        aria-expanded={isOpen}
                        className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-meta text-[11px] text-[#8F6A34] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-[15.5px] font-medium leading-[1.4] text-[#132322]">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#4E5B59] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#8F6A34]" : ""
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
                            <p className="pb-5 pl-8 pr-6 text-[14.5px] leading-[1.68] text-[#4E5B59]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
