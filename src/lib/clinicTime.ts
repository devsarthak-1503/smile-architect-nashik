export type ClinicStatusTone = "open" | "closing-soon" | "closed";

export interface ClinicLiveStatus {
  tone: ClinicStatusTone;
  isOpen: boolean;
  label: string;
  compactLabel: string;
  isTodayClosedForBooking: boolean;
}

export interface BookableDay {
  isoDate: string;
  weekdayShort: string;
  weekdayFull: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export type TimeSlotId = "morning" | "afternoon" | "evening";

export interface TimeSlotWindow {
  id: TimeSlotId;
  label: string;
  shortLabel: string;
  period: string;
  cutoffHourIST: number;
}

export const CLINIC_TIME_SLOTS: TimeSlotWindow[] = [
  {
    id: "morning",
    label: "10:00 AM – 1:00 PM",
    shortLabel: "10 AM – 1 PM",
    period: "Morning",
    cutoffHourIST: 12,
  },
  {
    id: "afternoon",
    label: "2:00 PM – 5:00 PM",
    shortLabel: "2 PM – 5 PM",
    period: "Afternoon",
    cutoffHourIST: 16,
  },
  {
    id: "evening",
    label: "5:00 PM – 9:00 PM",
    shortLabel: "5 PM – 9 PM",
    period: "Evening",
    cutoffHourIST: 20,
  },
];

const IST_TIMEZONE = "Asia/Kolkata";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const WEEKDAY_INDEX_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface ISTParts {
  weekdayIndex: number;
  weekdayShort: string;
  year: number;
  monthIndex: number;
  monthShort: string;
  day: number;
  hour: number;
  minute: number;
  isoDate: string;
}

export function getISTParts(date: Date = new Date()): ISTParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: IST_TIMEZONE,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  }

  let hour = Number(map.hour ?? 0);
  if (hour === 24) hour = 0;

  const year = Number(map.year ?? 2026);
  const monthShort = map.month ?? "Jan";
  const monthIndex = Math.max(0, MONTH_NAMES.indexOf(monthShort as (typeof MONTH_NAMES)[number]));
  const day = Number(map.day ?? 1);
  const monthPad = String(monthIndex + 1).padStart(2, "0");
  const dayPad = String(day).padStart(2, "0");

  return {
    weekdayIndex: WEEKDAY_INDEX_MAP[map.weekday ?? "Mon"] ?? 1,
    weekdayShort: map.weekday ?? "Mon",
    year,
    monthIndex,
    monthShort,
    day,
    hour,
    minute: Number(map.minute ?? 0),
    isoDate: `${year}-${monthPad}-${dayPad}`,
  };
}

/**
 * 5-state live clinic status strictly evaluated in Asia/Kolkata (IST).
 * Hours: Mon–Sat, 10:00 AM – 9:00 PM | Sunday Closed.
 */
export function getClinicLiveStatus(now: Date = new Date()): ClinicLiveStatus {
  const { weekdayIndex, hour, minute } = getISTParts(now);
  const currentMinutes = hour * 60 + minute;

  const openAt = 10 * 60; // 10:00 AM
  const closingSoonAt = 20 * 60 + 15; // 8:15 PM
  const closeAt = 21 * 60; // 9:00 PM

  // Sunday
  if (weekdayIndex === 0) {
    return {
      tone: "closed",
      isOpen: false,
      label: "Closed today · Opens Monday 10:00 AM",
      compactLabel: "Closed · Mon 10 AM",
      isTodayClosedForBooking: true,
    };
  }

  // Mon–Sat before 10:00 AM
  if (currentMinutes < openAt) {
    return {
      tone: "closed",
      isOpen: false,
      label: "Opens today at 10:00 AM",
      compactLabel: "Opens 10 AM",
      isTodayClosedForBooking: false,
    };
  }

  // Mon–Sat 10:00 AM – 8:14 PM
  if (currentMinutes < closingSoonAt) {
    return {
      tone: "open",
      isOpen: true,
      label: "Open now · Until 9:00 PM",
      compactLabel: "Open · Till 9 PM",
      isTodayClosedForBooking: hour >= 20,
    };
  }

  // Mon–Sat 8:15 PM – 8:59 PM
  if (currentMinutes < closeAt) {
    const nextDayWord = weekdayIndex === 6 ? "Monday" : "tomorrow";
    return {
      tone: "closing-soon",
      isOpen: true,
      label: `Closing soon (9:00 PM) · Book for ${nextDayWord}`,
      compactLabel: "Closing soon",
      isTodayClosedForBooking: true,
    };
  }

  // Mon–Sat 9:00 PM onwards
  const nextLabel = weekdayIndex === 6 ? "Monday" : "next working day";
  return {
    tone: "closed",
    isOpen: false,
    label: `Closed for today · Opens ${nextLabel} 10:00 AM`,
    compactLabel: weekdayIndex === 6 ? "Closed · Mon 10 AM" : "Closed · 10 AM",
    isTodayClosedForBooking: true,
  };
}

/**
 * Generates the next `count` open clinic days (Mon–Sat) in IST, skipping Sundays.
 * When Today is Sunday or IST hour >= 20 (all slots for Today have passed),
 * automatically advances so the user never lands on a dead date.
 */
export function getNextWorkingDays(count = 6, now: Date = new Date()): BookableDay[] {
  const ist = getISTParts(now);
  const anchorUtc = Date.UTC(ist.year, ist.monthIndex, ist.day, 12, 0, 0);

  const weekdayShortFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
  });
  const weekdayFullFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
  });
  const monthShortFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
  });
  const dayFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    day: "2-digit",
  });

  const days: BookableDay[] = [];
  let offset = ist.hour >= 20 ? 1 : 0;

  while (days.length < count && offset < 21) {
    const candidate = new Date(anchorUtc + offset * 86_400_000);
    const utcDay = candidate.getUTCDay();

    if (utcDay !== 0) {
      const weekdayShort = weekdayShortFmt.format(candidate);
      const weekdayFull = weekdayFullFmt.format(candidate);
      const monthShort = monthShortFmt.format(candidate);
      const dayNumber = dayFmt.format(candidate);
      const isoDate = candidate.toISOString().slice(0, 10);

      days.push({
        isoDate,
        weekdayShort,
        weekdayFull,
        dayNumber,
        monthShort,
        fullLabel: `${weekdayShort}, ${dayNumber} ${monthShort}`,
        isToday: offset === 0,
        isTomorrow: offset === 1,
      });
    }

    offset += 1;
  }

  return days;
}

/**
 * Returns whether a given time slot window is disabled for the selected IST date.
 * Only blocks past slots when the selected date equals Today in IST:
 *  - Morning (10 AM–1 PM): disabled if IST hour >= 12
 *  - Afternoon (2 PM–5 PM): disabled if IST hour >= 16
 *  - Evening (5 PM–9 PM): disabled if IST hour >= 20
 */
export function isSlotDisabledForDate(
  dayIso: string,
  slotId: TimeSlotId,
  now: Date = new Date()
): boolean {
  const ist = getISTParts(now);
  if (dayIso !== ist.isoDate) return false;
  const slot = CLINIC_TIME_SLOTS.find((s) => s.id === slotId);
  if (!slot) return false;
  return ist.hour >= slot.cutoffHourIST;
}

/**
 * Picks the first enabled slot window for a given date.
 */
export function getFirstAvailableSlot(
  dayIso: string,
  now: Date = new Date()
): TimeSlotWindow {
  for (const slot of CLINIC_TIME_SLOTS) {
    if (!isSlotDisabledForDate(dayIso, slot.id, now)) {
      return slot;
    }
  }
  return CLINIC_TIME_SLOTS[0];
}

export interface NormalizedPhone {
  isEmpty: boolean;
  isValid: boolean;
  digits: string;
  formatted: string;
}

/**
 * Auto-normalizes Indian phone inputs (strips spaces, dashes, parens, +91, leading 0).
 */
export function normalizeIndianPhone(raw: string): NormalizedPhone {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { isEmpty: true, isValid: true, digits: "", formatted: "" };
  }

  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return {
      isEmpty: false,
      isValid: true,
      digits,
      formatted: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`,
    };
  }

  return {
    isEmpty: false,
    isValid: false,
    digits,
    formatted: trimmed,
  };
}
