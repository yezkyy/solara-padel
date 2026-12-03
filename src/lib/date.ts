/**
 * Utility functions for Indonesian date formatting and manipulation
 * avoiding any UTC/local timezone shifts.
 */

export const MONTH_NAMES_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const MONTH_NAMES_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export const DAY_NAMES_ID = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export const DAY_NAMES_SHORT_ID = [
  "Min",
  "Sen",
  "Sel",
  "Rab",
  "Kam",
  "Jum",
  "Sab",
];

/**
 * Parses YYYY-MM-DD string into a local Date object without timezone offset bugs.
 */
export function parseISODate(isoString: string): Date {
  if (!isoString) return new Date();
  const parts = isoString.split("-").map(Number);
  if (parts.length < 3 || isNaN(parts[0]) || isNaN(parts[1]) || isNaN(parts[2])) {
    return new Date();
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/**
 * Formats a Date object to YYYY-MM-DD local ISO format.
 */
export function formatToISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Formats an ISO string (e.g. "2026-10-28") to Indonesian readable date.
 * Example: "Rabu, 28 Oktober 2026" or "28 Okt 2026"
 */
export function formatIndonesianDate(
  isoString: string,
  options: {
    withDayName?: boolean;
    monthStyle?: "long" | "short";
    withYear?: boolean;
  } = {}
): string {
  const { withDayName = true, monthStyle = "long", withYear = true } = options;
  const date = parseISODate(isoString);
  const dayName = DAY_NAMES_ID[date.getDay()];
  const dayNumber = date.getDate();
  const monthName =
    monthStyle === "short"
      ? MONTH_NAMES_SHORT_ID[date.getMonth()]
      : MONTH_NAMES_ID[date.getMonth()];
  const year = date.getFullYear();

  let formatted = `${dayNumber} ${monthName}`;
  if (withYear) {
    formatted += ` ${year}`;
  }
  if (withDayName) {
    formatted = `${dayName}, ${formatted}`;
  }
  return formatted;
}

/**
 * Returns a human-friendly relative badge for a date relative to today.
 * e.g. "Hari Ini", "Besok", "Lusa"
 */
export function getRelativeDayLabel(isoString: string): string | null {
  const today = formatToISO(new Date());
  if (isoString === today) return "Hari Ini";

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (isoString === formatToISO(tomorrow)) return "Besok";

  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);
  if (isoString === formatToISO(dayAfter)) return "Lusa";

  return null;
}
