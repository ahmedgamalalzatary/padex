/* ----------------------------------------------------------------
   PadeX Club — booking engine (client-side, localStorage only)
------------------------------------------------------------------ */

import type { Locale } from "@/i18n/config";
import type { Court } from "./data";

export type Booking = {
  id: string;
  courtId: string;
  courtName: string;
  sport: Court["sport"];
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  durationMinutes: number;
  price: number;
  name: string;
  phone: string;
  players: number;
  createdAt: number;
  paid: boolean;
};

const STORAGE_KEY = "padex.bookings.v1";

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

/* Peak hours: 17:00–23:00. Returns the price for a given court + time. */
export function priceFor(court: Court, time: string): number {
  const hour = parseInt(time.slice(0, 2), 10);
  const isPeak = hour >= 17 && hour < 23;
  const base: Record<string, { off: number; peak: number }> = {
    "padel-a": { off: 400, peak: 650 },
    "padel-b": { off: 350, peak: 550 },
    football: { off: 450, peak: 700 },
  };
  const p = base[court.id] ?? { off: 400, peak: 600 };
  return isPeak ? p.peak : p.off;
}

export function isPeak(time: string): boolean {
  const hour = parseInt(time.slice(0, 2), 10);
  return hour >= 17 && hour < 23;
}

/* ---- slot generation ------------------------------------------ */

/* Club runs 08:00 → 02:00. We expose slots from 08:00 to 23:30. */
export function generateSlots(slotMinutes: number): string[] {
  const slots: string[] = [];
  const startMin = 8 * 60; // 08:00
  const endMin = 24 * 60; // last start before close-ish
  for (let m = startMin; m + slotMinutes <= endMin; m += slotMinutes) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`);
  }
  return slots;
}

/* Deterministic "already booked" slots so the grid looks alive,
   combined with the user's real localStorage bookings. */
function seededBooked(courtId: string, date: string, slots: string[]): Set<string> {
  let seed = 0;
  const key = `${courtId}-${date}`;
  for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  const taken = new Set<string>();
  const count = 3 + (seed % 4); // 3–6 pre-booked slots
  for (let i = 0; i < count; i++) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    taken.add(slots[seed % slots.length]);
  }
  return taken;
}

export function getTakenSlots(courtId: string, date: string, slotMinutes: number): Set<string> {
  const slots = generateSlots(slotMinutes);
  const taken = seededBooked(courtId, date, slots);
  for (const b of getBookings()) {
    if (b.courtId === courtId && b.date === date) taken.add(b.time);
  }
  return taken;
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

export function formatTime(time: string, locale: Locale): string {
  const [h, m] = time.split(":").map(Number);
  const [am, pm] = locale === "ar" ? ["ص", "م"] : ["AM", "PM"];
  const period = h >= 12 ? pm : am;
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

export function newId(): string {
  return `PX-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(
    Math.random() * 900 + 100,
  )}`;
}
