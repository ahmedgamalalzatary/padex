"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Station } from "@/lib/data";
import { Link, useI18n } from "@/i18n/client";
import { toLatinDigits } from "@/i18n/config";
import {
  HOUR_OPTIONS,
  allStartHours,
  canStart,
  earliestStart,
  formatHour,
  formatRange,
  getTakenHours,
  isPeakHour,
  newId,
  nextDays,
  peakHoursIn,
  prettyDate,
  priceFor,
  saveBooking,
  type Booking,
} from "@/lib/booking";
import { ArrowIcon } from "@/components/ui";
import { Stepper } from "./stepper";

const EASE = [0.16, 1, 0.3, 1] as const;

type Details = { name: string; phone: string; players: number };

export function BookingFlow() {
  const { t, locale, STATIONS } = useI18n();
  const [days] = useState(() => nextDays(14, locale));
  const getStation = (id: string) => STATIONS.find((s) => s.id === id);
  const params = useSearchParams();
  const preset = params.get("station");
  const presetStation = preset ? getStation(preset) : undefined;

  const [step, setStep] = useState(presetStation ? 1 : 0);
  const [dir, setDir] = useState(1);
  const [stationId, setStationId] = useState(presetStation?.id ?? "");
  const [date, setDate] = useState(days[0].value);
  const [hours, setHours] = useState(2);
  const [startHour, setStartHour] = useState<number | null>(null);
  const [details, setDetails] = useState<Details>({
    name: "",
    phone: "",
    players: presetStation?.playerOptions[0] ?? 1,
  });
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const station = getStation(stationId);
  const starts = useMemo(() => allStartHours(), []);
  const taken = useMemo(
    () => (station ? getTakenHours(station.id, date) : new Set<number>()),
    [station, date],
  );
  const earliest = useMemo(() => earliestStart(date), [date]);
  const sign = locale === "ar" ? -1 : 1; // slide direction
  const price = station && startHour !== null ? priceFor(station, startHour, hours) : 0;

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setStep(next);
  }

  function pickStation(s: Station) {
    setStationId(s.id);
    setStartHour(null);
    setDetails((d) => ({ ...d, players: s.playerOptions[0] }));
    go(1);
  }

  function pickDate(value: string) {
    setDate(value);
    setStartHour(null);
  }

  function pickHours(n: number) {
    setHours(n);
    if (startHour !== null && !canStart(startHour, n, taken, earliest)) setStartHour(null);
  }

  function confirmPayment() {
    if (!station || startHour === null) return;
    setProcessing(true);
    setTimeout(() => {
      const booking: Booking = {
        id: newId(),
        stationId: station.id,
        stationName: station.name,
        kind: station.kind,
        date,
        startHour,
        hours,
        price,
        name: details.name,
        phone: details.phone,
        players: details.players,
        createdAt: Date.now(),
        paid: true,
      };
      saveBooking(booking);
      setProcessing(false);
      setConfirmed(booking);
    }, 1700);
  }

  const canDetails = details.name.trim().length > 1 && details.phone.trim().length >= 8;
  const canPay =
    card.number.replace(/\s/g, "").length >= 12 &&
    card.name.trim().length > 1 &&
    card.expiry.length >= 4 &&
    card.cvc.length >= 3;

  if (confirmed) return <Confirmation booking={confirmed} />;

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
      {/* Main panel */}
      <div>
        <Stepper current={step} />

        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: sign * dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: sign * dir * -40 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {/* STEP 0 — station */}
              {step === 0 && (
                <Step title={t("Choose your station")} subtitle={t("Where do you want to play?")}>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {STATIONS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => pickStation(s)}
                        className="group relative overflow-hidden rounded-2xl border border-line text-start transition-all hover:-translate-y-1 hover:border-neon"
                      >
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={s.image}
                            alt={s.name}
                            fill
                            sizes="(max-width:768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-night-deep/90 to-transparent" />
                          <div className="absolute bottom-0 p-4">
                            <span className="text-[0.65rem] uppercase tracking-wider text-white/75">
                              {t(s.kind)}
                            </span>
                            <h3 className="font-display text-lg text-white">{s.name}</h3>
                            <p className="text-xs text-white/60">
                              {t("{n} EGP / hr", { n: s.rate.offPeak })} · {s.capacity}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </Step>
              )}

              {/* STEP 1 — date */}
              {step === 1 && station && (
                <Step title={t("Pick a date")} subtitle={t("Booking {name}", { name: station.name })}>
                  <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2">
                    {days.map((d) => {
                      const active = d.value === date;
                      return (
                        <button
                          key={d.value}
                          onClick={() => pickDate(d.value)}
                          className={`flex min-w-[4.5rem] flex-col items-center gap-1 rounded-2xl border px-4 py-4 transition-all ${
                            active
                              ? "border-night bg-night text-canvas"
                              : "border-line bg-paper hover:border-ink/40"
                          }`}
                        >
                          <span className="text-xs uppercase tracking-wide opacity-70">
                            {d.weekday}
                          </span>
                          <span className="font-display text-2xl">{d.day}</span>
                          <span className="text-xs opacity-70">{d.month}</span>
                        </button>
                      );
                    })}
                  </div>
                  <NavRow onBack={() => go(0)} onNext={() => go(2)} nextLabel={t("Choose time")} />
                </Step>
              )}

              {/* STEP 2 — hours + start time */}
              {step === 2 && station && (
                <Step title={t("Pick your hours")} subtitle={prettyDate(date, locale)}>
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-ink-soft">
                    {t("How long?")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {HOUR_OPTIONS.map((n) => (
                      <button
                        key={n}
                        onClick={() => pickHours(n)}
                        aria-pressed={hours === n}
                        className={`min-w-[4.5rem] rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                          hours === n
                            ? "border-neon bg-neon text-white"
                            : "border-line bg-paper hover:border-ink/40"
                        }`}
                      >
                        {n === 1 ? t("1 hour") : t("{n} hours", { n })}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 mb-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
                      {t("Start time")}
                    </p>
                    <div className="flex gap-4 text-xs text-ink-soft">
                      <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-full bg-paper ring-1 ring-line" /> {t("Day rate")}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-full bg-neon" /> {t("Prime time")}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-full bg-canvas-2" /> {t("Booked")}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                    {starts.map((h) => {
                      const isTaken = taken.has(h);
                      const available = canStart(h, hours, taken, earliest);
                      const inSession =
                        startHour !== null && h >= startHour && h < startHour + hours;
                      const active = h === startHour;
                      return (
                        <button
                          key={h}
                          disabled={!available}
                          onClick={() => setStartHour(h)}
                          className={`relative rounded-xl border py-3 text-sm font-medium transition-all ${
                            active
                              ? "border-night bg-night text-canvas"
                              : inSession
                                ? "border-neon/40 bg-neon/15 text-ink"
                                : isTaken
                                  ? "cursor-not-allowed border-transparent bg-canvas-2 text-ink-soft/40 line-through"
                                  : !available
                                    ? "cursor-not-allowed border-line/60 bg-paper text-ink-soft/40"
                                    : "border-line bg-paper hover:border-neon hover:-translate-y-0.5"
                          }`}
                        >
                          {formatHour(h, locale)}
                          {!isTaken && isPeakHour(h) && !active && (
                            <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-neon" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {startHour !== null && (
                    <p className="mt-5 text-sm text-ink-soft">
                      {t("Your session")}:{" "}
                      <span className="font-medium text-ink">
                        {formatRange(startHour, hours, locale)}
                      </span>
                    </p>
                  )}
                  <NavRow
                    onBack={() => go(1)}
                    onNext={() => go(3)}
                    nextDisabled={startHour === null}
                    nextLabel={t("Add details")}
                  />
                </Step>
              )}

              {/* STEP 3 — details */}
              {step === 3 && station && (
                <Step title={t("Your details")} subtitle={t("Who's the booking under?")}>
                  <div className="grid max-w-lg gap-5">
                    <Field label={t("Full name")}>
                      <input
                        value={details.name}
                        onChange={(e) => setDetails({ ...details, name: e.target.value })}
                        placeholder={t("e.g. Omar Hassan")}
                        className="input"
                      />
                    </Field>
                    <Field label={t("Phone number")}>
                      <input
                        value={details.phone}
                        onChange={(e) => setDetails({ ...details, phone: toLatinDigits(e.target.value) })}
                        placeholder="+20 1XX XXX XXXX"
                        inputMode="tel"
                        dir="ltr"
                        className="input rtl:text-right"
                      />
                    </Field>
                    <Field label={t("Players")}>
                      <div className="flex gap-2">
                        {station.playerOptions.map((n) => (
                          <button
                            key={n}
                            onClick={() => setDetails({ ...details, players: n })}
                            className={`flex-1 rounded-xl border py-3 text-sm font-medium transition-colors ${
                              details.players === n
                                ? "border-night bg-night text-canvas"
                                : "border-line bg-paper hover:border-ink/40"
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </Field>
                  </div>
                  <NavRow
                    onBack={() => go(2)}
                    onNext={() => go(4)}
                    nextDisabled={!canDetails}
                    nextLabel={t("Continue to payment")}
                  />
                </Step>
              )}

              {/* STEP 4 — payment */}
              {step === 4 && station && (
                <Step title={t("Payment")} subtitle={t("Secure checkout · demo mode")}>
                  <div className="grid max-w-lg gap-5">
                    <div className="rounded-xl border border-neon/30 bg-neon/5 px-4 py-3 text-xs text-ink-soft">
                      {t("This is a demo — no real card is charged. Try")}{" "}
                      <span dir="ltr" className="inline-block font-medium text-ink">4242 4242 4242 4242</span>.
                    </div>
                    <Field label={t("Card number")}>
                      <input
                        value={card.number}
                        onChange={(e) =>
                          setCard({ ...card, number: formatCard(e.target.value) })
                        }
                        placeholder="4242 4242 4242 4242"
                        inputMode="numeric"
                        maxLength={19}
                        dir="ltr"
                        className="input rtl:text-right"
                      />
                    </Field>
                    <Field label={t("Name on card")}>
                      <input
                        value={card.name}
                        onChange={(e) => setCard({ ...card, name: e.target.value })}
                        placeholder="OMAR HASSAN"
                        className="input uppercase"
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label={t("Expiry")}>
                        <input
                          value={card.expiry}
                          onChange={(e) =>
                            setCard({ ...card, expiry: formatExpiry(e.target.value) })
                          }
                          placeholder="MM/YY"
                          maxLength={5}
                          dir="ltr"
                          className="input rtl:text-right"
                        />
                      </Field>
                      <Field label={t("CVC")}>
                        <input
                          value={card.cvc}
                          onChange={(e) =>
                            setCard({ ...card, cvc: toLatinDigits(e.target.value).replace(/\D/g, "").slice(0, 4) })
                          }
                          placeholder="123"
                          inputMode="numeric"
                          dir="ltr"
                          className="input rtl:text-right"
                        />
                      </Field>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => go(3)}
                      className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
                    >
                      {t("Back")}
                    </button>
                    <button
                      onClick={confirmPayment}
                      disabled={!canPay || processing}
                      className="group inline-flex items-center gap-2 rounded-full bg-neon px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-neon-bright disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {processing ? (
                        <>
                          <Spinner /> {t("Processing…")}
                        </>
                      ) : (
                        <>
                          {t("Pay {price} EGP", { price })} <ArrowIcon />
                        </>
                      )}
                    </button>
                  </div>
                </Step>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Summary rail */}
      <SummaryRail
        station={station}
        date={date}
        startHour={startHour}
        hours={hours}
        price={price}
        players={details.players}
        step={step}
      />
    </div>
  );
}

/* ---- sub-components -------------------------------------------- */

function Step({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow text-neon">{subtitle}</p>
      <h2 className="font-display mt-2 text-3xl tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-ink-soft">
        {label}
      </span>
      {children}
    </label>
  );
}

function NavRow({
  onBack,
  onNext,
  nextDisabled,
  nextLabel,
}: {
  onBack: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel: string;
}) {
  const { t } = useI18n();
  return (
    <div className="mt-10 flex items-center gap-3">
      <button
        onClick={onBack}
        className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
      >
        {t("Back")}
      </button>
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="group inline-flex items-center gap-2 rounded-full bg-night px-7 py-3.5 text-sm font-medium text-canvas transition-all hover:bg-night-deep disabled:cursor-not-allowed disabled:opacity-40"
      >
        {nextLabel} <ArrowIcon />
      </button>
    </div>
  );
}

function SummaryRail({
  station,
  date,
  startHour,
  hours,
  price,
  players,
  step,
}: {
  station: Station | undefined;
  date: string;
  startHour: number | null;
  hours: number;
  price: number;
  players: number;
  step: number;
}) {
  const { t, locale } = useI18n();
  const peak = startHour !== null ? peakHoursIn(startHour, hours) : 0;
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-3xl border border-line bg-paper">
        {station ? (
          <div className="relative h-36">
            <Image src={station.image} alt={station.name} fill className="object-cover" sizes="22rem" />
            <div className="absolute inset-0 bg-gradient-to-t from-night-deep/85 to-transparent" />
            <div className="absolute bottom-0 p-5 text-white">
              <span className="text-[0.65rem] uppercase tracking-wider text-white/75">
                {t(station.kind)}
              </span>
              <h3 className="font-display text-xl">{station.name}</h3>
            </div>
          </div>
        ) : (
          <div className="grid h-36 place-items-center bg-canvas-2 text-sm text-ink-soft">
            {t("Select a station to begin")}
          </div>
        )}

        <div className="space-y-4 p-6">
          <SummaryRow label={t("Date")} value={step >= 1 ? prettyDate(date, locale) : "—"} />
          <SummaryRow
            label={t("Time")}
            value={startHour !== null ? formatRange(startHour, hours, locale) : "—"}
          />
          <SummaryRow
            label={t("Duration")}
            value={step >= 2 ? (hours === 1 ? t("1 hour") : t("{n} hours", { n: hours })) : "—"}
          />
          <SummaryRow label={t("Players")} value={step >= 3 ? `${players}` : "—"} />

          <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
            <span className="text-sm text-ink-soft">{t("Total")}</span>
            <span className="font-display text-2xl">
              {price ? `${price}` : "—"}
              {price ? <span className="ms-1 text-sm text-ink-soft">{t("EGP")}</span> : null}
            </span>
          </div>
          {startHour !== null && station && (
            <p className="text-xs text-ink-soft">
              {peak === 0
                ? t("Day rate: {rate} EGP / hr.", { rate: station.rate.offPeak })
                : peak === hours
                  ? t("Prime-time rate: {rate} EGP / hr (6 PM – midnight).", { rate: station.rate.peak })
                  : t("{peak} of {hours} hours at prime-time rate (6 PM – midnight).", { peak, hours })}
            </p>
          )}
        </div>
      </div>
      <p className="mt-4 px-2 text-xs leading-relaxed text-ink-soft">
        {t("Free cancellation up to 3 hours before your session. Bookings are saved to this device for the demo.")}
      </p>
    </aside>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-ink-soft">{label}</span>
      <span className="text-end font-medium text-ink">{value}</span>
    </div>
  );
}

function Confirmation({ booking }: { booking: Booking }) {
  const { t, locale } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="mx-auto max-w-xl text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
        className="mx-auto grid size-20 place-items-center rounded-full bg-neon/10"
      >
        <span className="grid size-14 place-items-center rounded-full bg-neon text-white">
          <svg viewBox="0 0 24 24" className="size-7" fill="none">
            <motion.path
              d="M5 12.5l4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            />
          </svg>
        </span>
      </motion.div>

      <p className="eyebrow mt-8 text-neon">{t("Booking confirmed")}</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">
        {t("Game on.")}
      </h1>
      <p className="mt-4 text-ink-soft">
        {t("See you at GG Lounge, {name}. Your ticket has been sent to", {
          name: booking.name.split(" ")[0],
        })}{" "}
        <bdi dir="ltr">{booking.phone}</bdi>.
      </p>

      <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper text-start">
        <div className="flex items-center justify-between border-b border-dashed border-line bg-night px-6 py-4 text-canvas">
          <span className="font-display text-lg">GG Lounge</span>
          <span className="text-xs uppercase tracking-wider text-white/60">
            {booking.id}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-y-5 p-6">
          <Ticket label={t("Station")} value={booking.stationName} />
          <Ticket label={t("Players")} value={`${booking.players}`} />
          <Ticket label={t("Date")} value={prettyDate(booking.date, locale)} />
          <Ticket label={t("Time")} value={formatRange(booking.startHour, booking.hours, locale)} />
          <Ticket
            label={t("Duration")}
            value={booking.hours === 1 ? t("1 hour") : t("{n} hours", { n: booking.hours })}
          />
          <Ticket label={t("Paid")} value={t("{n} EGP", { n: booking.price })} />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-ink hover:text-canvas"
        >
          {t("Back home")}
        </Link>
        <button
          onClick={() => window.location.reload()}
          className="group inline-flex items-center gap-2 rounded-full bg-neon px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neon-bright"
        >
          {t("Book another")} <ArrowIcon />
        </button>
      </div>
    </motion.div>
  );
}

function Ticket({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-ink-soft/70">{label}</p>
      <p className="font-display mt-1 text-lg">{value}</p>
    </div>
  );
}

function Spinner() {
  return (
    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
  );
}

/* ---- formatters ----------------------------------------------- */
function formatCard(v: string) {
  return toLatinDigits(v)
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}
function formatExpiry(v: string) {
  const digits = toLatinDigits(v).replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
