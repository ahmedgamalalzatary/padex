import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book a Court",
  description:
    "Reserve a padel or football court at PadeX Club in three taps. Pick your court, date and time.",
};

export default function BookPage() {
  return (
    <div className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <Section>
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow text-turf">Reservations</p>
          <h1 className="font-display mt-3 display-md">Book your game.</h1>
          <p className="mt-4 text-ink-soft">
            Four quick steps and you&apos;re on court. Slots update in real time — grab
            yours before someone else does.
          </p>
        </div>

        <Suspense fallback={<BookingSkeleton />}>
          <BookingFlow />
        </Suspense>
      </Section>
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div className="h-96 animate-pulse rounded-3xl bg-canvas-2" />
      <div className="h-80 animate-pulse rounded-3xl bg-canvas-2" />
    </div>
  );
}
