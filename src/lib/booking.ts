/* ----------------------------------------------------------------
   GG Lounge — booking engine (client-side, localStorage only)
   Times are whole hours after midnight of the booking day, so a
   session can run past midnight (25 = 1 AM the next day).
------------------------------------------------------------------ */

import type { Locale } from "@/i18n/config";
import { CLOSE_HOUR, OPEN_HOUR, PEAK_END, PEAK_START, type Station } from "./data";

export type Booking = {
  id: string;
  stationId: string;
  stationName: string;
  kind: Station["kind"];
  date: string; // YYYY-MM-DD
  startHour: number;
  hours: number;
  price: number;
  name: string;
  phone: string;
  players: number;
  createdAt: number;
  paid: boolean;
};

export const HOUR_OPTIONS = [1, 2, 3, 4, 5];

const STORAGE_KEY = "gglounge.bookings.v1";

/* ---- persistence ---------------------------------------------- */

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  if (typeof window === "undefined") return;
  const all = getBookings();
  all.push(booking);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

/* ---- pricing --------------------------------------------------- */

export function isPeakHour(hour: number): boolean {
  return hour >= PEAK_START && hour < PEAK_END;
}

/* Each hour is charged at its own rate, so a 4–8 PM session mixes both. */
export function priceFor(station: Station, startHour: number, hours: number): number {
  let total = 0;
  for (let h = startHour; h < startHour + hours; h++) {
    total += isPeakHour(h) ? station.rate.peak : station.rate.offPeak;
  }
  return total;
}

export function peakHoursIn(startHour: number, hours: number): number {
  let n = 0;
  for (let h = startHour; h < startHour + hours; h++) if (isPeakHour(h)) n++;
  return n;
}

/* ---- availability --------------------------------------------- */

/* Every start hour the lounge offers, regardless of length. */
export function allStartHours(): number[] {
  const out: number[] = [];
  for (let h = OPEN_HOUR; h < CLOSE_HOUR; h++) out.push(h);
  return out;
}

/* Deterministic "already booked" hours so the grid looks alive,
   combined with the user's real localStorage bookings. */
function seededTaken(stationId: string, date: string): Set<number> {
  let seed = 0;
  const key = `${stationId}-${date}`;
  for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  const taken = new Set<number>();
  const blocks = 2 + (seed % 3); // 2–4 bookings
  const span = CLOSE_HOUR - OPEN_HOUR;
  for (let i = 0; i < blocks; i++) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const start = OPEN_HOUR + (seed % span);
    const length = 1 + ((seed >>> 8) % 3); // 1–3 hours
    for (let h = start; h < Math.min(start + length, CLOSE_HOUR); h++) taken.add(h);
  }
  return taken;
}

export function getTakenHours(stationId: string, date: string): Set<number> {
  const taken = seededTaken(stationId, date);
  for (const b of getBookings()) {
    if (b.stationId === stationId && b.date === date) {
      for (let h = b.startHour; h < b.startHour + b.hours; h++) taken.add(h);
    }
  }
  return taken;
}

/* The first start hour still ahead: the next full hour today, opening time on later days. */
export function earliestStart(date: string, now = new Date()): number {
  if (date !== toISODate(now)) return OPEN_HOUR;
  return Math.max(OPEN_HOUR, now.getHours() + 1);
}

/* A start works when it is not in the past, every hour of the session is free,
   and it ends by closing. */
export function canStart(
  startHour: number,
  hours: number,
  taken: Set<number>,
  earliest = OPEN_HOUR,
): boolean {
  if (startHour < earliest || startHour + hours > CLOSE_HOUR) return false;
  for (let h = startHour; h < startHour + hours; h++) if (taken.has(h)) return false;
  return true;
}

/* Arabic dates keep Latin digits, matching the prices and times. */
const DATE_LOCALE: Record<Locale, string> = { en: "en-US", ar: "ar-EG-u-nu-latn" };

/* ---- date helpers --------------------------------------------- */

export function nextDays(count: number, locale: Locale): { value: string; weekday: string; day: string; month: string }[] {
  const out = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    out.push({
      value: toISODate(d),
      weekday: d.toLocaleDateString(DATE_LOCALE[locale], { weekday: "short" }),
      day: d.toLocaleDateString(DATE_LOCALE[locale], { day: "2-digit" }),
      month: d.toLocaleDateString(DATE_LOCALE[locale], { month: "short" }),
    });
  }
  return out;
}

export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export function prettyDate(iso: string, locale: Locale): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(DATE_LOCALE[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/* 25 → "1:00 AM" */
export function formatHour(hour: number, locale: Locale): string {
  const h = hour % 24;
  const [am, pm] = locale === "ar" ? ["ص", "م"] : ["AM", "PM"];
  const period = h >= 12 ? pm : am;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:00 ${period}`;
}

export function formatRange(startHour: number, hours: number, locale: Locale): string {
  return `${formatHour(startHour, locale)} – ${formatHour(startHour + hours, locale)}`;
}

export function newId(): string {
  return `GG-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(
    Math.random() * 900 + 100,
  )}`;
}
