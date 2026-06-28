"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { COURTS } from "@/lib/data";
import {
  formatTime,
  generateSlots,
  getCourt,
  getTakenSlots,
  isPeak,
  newId,
  nextDays,
  prettyDate,
  priceFor,
  saveBooking,
  type Booking,
} from "@/lib/booking";
import { ArrowIcon } from "@/components/ui";
import { Stepper } from "./stepper";

const EASE = [0.16, 1, 0.3, 1] as const;
const DAYS = nextDays(14);

type Details = { name: string; phone: string; players: number };

export function BookingFlow() {
  const params = useSearchParams();
  const presetCourt = params.get("court");

  const [step, setStep] = useState(presetCourt && getCourt(presetCourt) ? 1 : 0);
  const [dir, setDir] = useState(1);
  const [courtId, setCourtId] = useState(presetCourt ?? "");
  const [date, setDate] = useState(DAYS[0].value);
  const [time, setTime] = useState("");
  const [details, setDetails] = useState<Details>({ name: "", phone: "", players: 2 });
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const court = getCourt(courtId);
  const slots = useMemo(
    () => (court ? generateSlots(court.slotMinutes) : []),
    [court],
  );
  const taken = useMemo(
    () => (court ? getTakenSlots(court.id, date, court.slotMinutes) : new Set<string>()),
    [court, date],
  );
  const price = court && time ? priceFor(court, time) : 0;

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setStep(next);
  }

  function pickCourt(id: string) {
    setCourtId(id);
    setTime("");
    go(1);
  }

  function confirmPayment() {
    if (!court) return;
    setProcessing(true);
    setTimeout(() => {
      const booking: Booking = {
        id: newId(),
        courtId: court.id,
        courtName: court.name,
        sport: court.sport,
        date,
        time,
        durationMinutes: court.slotMinutes,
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
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_22rem]">
      {/* Main panel */}
      <div>
        <Stepper current={step} />

        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {/* STEP 0 — court */}
              {step === 0 && (
                <Step title="Choose your court" subtitle="Where do you want to play?">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {COURTS.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => pickCourt(c.id)}
                        className="group relative overflow-hidden rounded-2xl border border-line text-left transition-all hover:-translate-y-1 hover:border-turf"
                      >
                        <div className="relative aspect-[4/3]">
                          <Image
                            src={c.image}
                            alt={c.name}
                            fill
                            sizes="(max-width:768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 to-transparent" />
                          <div className="absolute bottom-0 p-4">
                            <span className="text-[0.65rem] uppercase tracking-wider text-turf-bright">
                              {c.sport}
                            </span>
                            <h3 className="font-display text-lg text-white">{c.name}</h3>
                            <p className="text-xs text-white/60">
                              {c.slotMinutes} min · {c.capacity}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </Step>
              )}

              {/* STEP 1 — date */}
              {step === 1 && court && (
                <Step title="Pick a date" subtitle={`Booking ${court.name}`}>
                  <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2">
                    {DAYS.map((d) => {
                      const active = d.value === date;
                      return (
                        <button
                          key={d.value}
                          onClick={() => setDate(d.value)}
                          className={`flex min-w-[4.5rem] flex-col items-center gap-1 rounded-2xl border px-4 py-4 transition-all ${
                            active
                              ? "border-navy bg-navy text-canvas"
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
                  <NavRow onBack={() => go(0)} onNext={() => go(2)} nextLabel="Choose time" />
                </Step>
              )}

              {/* STEP 2 — time */}
              {step === 2 && court && (
                <Step title="Pick a time" subtitle={prettyDate(date)}>
                  <div className="mb-5 flex gap-4 text-xs text-ink-soft">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-paper ring-1 ring-line" /> Off-peak
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-turf" /> Peak
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-canvas-2" /> Booked
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
                    {slots.map((slot) => {
                      const isTaken = taken.has(slot);
                      const active = slot === time;
                      const peak = isPeak(slot);
                      return (
                        <button
                          key={slot}
                          disabled={isTaken}
                          onClick={() => setTime(slot)}
                          className={`relative rounded-xl border py-3 text-sm font-medium transition-all ${
                            isTaken
                              ? "cursor-not-allowed border-transparent bg-canvas-2 text-ink-soft/40 line-through"
                              : active
                                ? "border-navy bg-navy text-canvas"
                                : "border-line bg-paper hover:border-turf hover:-translate-y-0.5"
                          }`}
                        >
                          {formatTime(slot)}
                          {!isTaken && peak && !active && (
                            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-turf" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <NavRow
                    onBack={() => go(1)}
                    onNext={() => go(3)}
                    nextDisabled={!time}
                    nextLabel="Add details"
                  />
                </Step>
              )}

              {/* STEP 3 — details */}
              {step === 3 && court && (
                <Step title="Your details" subtitle="Who's the booking under?">
                  <div className="grid max-w-lg gap-5">
                    <Field label="Full name">
                      <input
                        value={details.name}
                        onChange={(e) => setDetails({ ...details, name: e.target.value })}
                        placeholder="e.g. Omar Hassan"
                        className="input"
                      />
                    </Field>
                    <Field label="Phone number">
                      <input
                        value={details.phone}
                        onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                        placeholder="+20 1XX XXX XXXX"
                        inputMode="tel"
                        className="input"
                      />
                    </Field>
                    <Field label="Players">
                      <div className="flex gap-2">
                        {(court.sport === "padel" ? [2, 3, 4] : [6, 8, 10]).map((n) => (
                          <button
                            key={n}
                            onClick={() => setDetails({ ...details, players: n })}
                            className={`flex-1 rounded-xl border py-3 text-sm font-medium transition-colors ${
                              details.players === n
                                ? "border-navy bg-navy text-canvas"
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
                    nextLabel="Continue to payment"
                  />
                </Step>
              )}

              {/* STEP 4 — payment */}
              {step === 4 && court && (
                <Step title="Payment" subtitle="Secure checkout · demo mode">
                  <div className="grid max-w-lg gap-5">
                    <div className="rounded-xl border border-turf/30 bg-turf/5 px-4 py-3 text-xs text-ink-soft">
                      This is a demo — no real card is charged. Try{" "}
                      <span className="font-medium text-ink">4242 4242 4242 4242</span>.
                    </div>
                    <Field label="Card number">
                      <input
                        value={card.number}
                        onChange={(e) =>
                          setCard({ ...card, number: formatCard(e.target.value) })
                        }
                        placeholder="4242 4242 4242 4242"
                        inputMode="numeric"
                        maxLength={19}
                        className="input"
                      />
                    </Field>
                    <Field label="Name on card">
                      <input
                        value={card.name}
                        onChange={(e) => setCard({ ...card, name: e.target.value })}
                        placeholder="OMAR HASSAN"
                        className="input uppercase"
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry">
                        <input
                          value={card.expiry}
                          onChange={(e) =>
                            setCard({ ...card, expiry: formatExpiry(e.target.value) })
                          }
                          placeholder="MM/YY"
                          maxLength={5}
                          className="input"
                        />
                      </Field>
                      <Field label="CVC">
                        <input
                          value={card.cvc}
                          onChange={(e) =>
                            setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })
                          }
                          placeholder="123"
                          inputMode="numeric"
                          className="input"
                        />
                      </Field>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => go(3)}
                      className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
                    >
                      Back
                    </button>
                    <button
                      onClick={confirmPayment}
                      disabled={!canPay || processing}
                      className="group inline-flex items-center gap-2 rounded-full bg-turf px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-turf-bright disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {processing ? (
                        <>
                          <Spinner /> Processing…
                        </>
                      ) : (
                        <>
                          Pay {price} EGP <ArrowIcon />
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
        court={court}
        date={date}
        time={time}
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
      <p className="eyebrow text-turf">{subtitle}</p>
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
  return (
    <div className="mt-10 flex items-center gap-3">
      <button
        onClick={onBack}
        className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
      >
        Back
      </button>
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-canvas transition-all hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-40"
      >
        {nextLabel} <ArrowIcon />
      </button>
    </div>
  );
}

function SummaryRail({
  court,
  date,
  time,
  price,
  players,
  step,
}: {
  court: ReturnType<typeof getCourt>;
  date: string;
  time: string;
  price: number;
  players: number;
  step: number;
}) {
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <div className="overflow-hidden rounded-3xl border border-line bg-paper">
        {court ? (
          <div className="relative h-36">
            <Image src={court.image} alt={court.name} fill className="object-cover" sizes="22rem" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
            <div className="absolute bottom-0 p-5 text-white">
              <span className="text-[0.65rem] uppercase tracking-wider text-turf-bright">
                {court.sport}
              </span>
              <h3 className="font-display text-xl">{court.name}</h3>
            </div>
          </div>
        ) : (
          <div className="grid h-36 place-items-center bg-canvas-2 text-sm text-ink-soft">
            Select a court to begin
          </div>
        )}

        <div className="space-y-4 p-6">
          <SummaryRow label="Date" value={step >= 1 ? prettyDate(date) : "—"} />
          <SummaryRow label="Time" value={time ? formatTime(time) : "—"} />
          <SummaryRow
            label="Duration"
            value={court ? `${court.slotMinutes} min` : "—"}
          />
          <SummaryRow label="Players" value={step >= 3 ? `${players}` : "—"} />

          <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
            <span className="text-sm text-ink-soft">Total</span>
            <span className="font-display text-2xl">
              {price ? `${price}` : "—"}
              {price ? <span className="ml-1 text-sm text-ink-soft">EGP</span> : null}
            </span>
          </div>
          {time && (
            <p className="text-xs text-ink-soft">
              {isPeak(time) ? "Peak rate applied (5–11 PM)." : "Off-peak rate."}
            </p>
          )}
        </div>
      </div>
      <p className="mt-4 px-2 text-xs leading-relaxed text-ink-soft">
        Free cancellation up to 6 hours before your slot. Bookings are saved to this
        device for the demo.
      </p>
    </aside>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-soft">{label}</span>
      <span className="font-medium text-ink">{value}</span>
    </div>
  );
}

function Confirmation({ booking }: { booking: Booking }) {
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
        className="mx-auto grid size-20 place-items-center rounded-full bg-turf/10"
      >
        <span className="grid size-14 place-items-center rounded-full bg-turf text-white">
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

      <p className="eyebrow mt-8 text-turf">Booking confirmed</p>
      <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">
        You&apos;re on court.
      </h1>
      <p className="mt-4 text-ink-soft">
        See you at PadeX, {booking.name.split(" ")[0]}. A confirmation has been sent to{" "}
        {booking.phone}.
      </p>

      <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-paper text-left">
        <div className="flex items-center justify-between border-b border-dashed border-line bg-navy px-6 py-4 text-canvas">
          <span className="font-display text-lg">PadeX Club</span>
          <span className="text-xs uppercase tracking-wider text-white/60">
            {booking.id}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-y-5 p-6">
          <Ticket label="Court" value={booking.courtName} />
          <Ticket label="Players" value={`${booking.players}`} />
          <Ticket label="Date" value={prettyDate(booking.date)} />
          <Ticket label="Time" value={formatTime(booking.time)} />
          <Ticket label="Duration" value={`${booking.durationMinutes} min`} />
          <Ticket label="Paid" value={`${booking.price} EGP`} />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-ink hover:text-canvas"
        >
          Back home
        </Link>
        <button
          onClick={() => window.location.reload()}
          className="group inline-flex items-center gap-2 rounded-full bg-turf px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-turf-bright"
        >
          Book another <ArrowIcon />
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
  return v
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}
function formatExpiry(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}
