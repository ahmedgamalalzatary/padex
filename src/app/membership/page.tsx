import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon, Pill } from "@/components/ui";
import { CourtLineDivider } from "@/components/court-lines";
import { MEMBERSHIPS, PRICING } from "@/lib/data";

export const metadata: Metadata = {
  title: "Membership & Pricing",
  description:
    "Pay-as-you-play or join the club. Transparent peak and off-peak court rates and membership tiers at PadeX Club.",
};

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="var(--turf)" opacity="0.12" />
      <path
        d="M5 8.2l2 2 4-4.4"
        stroke="var(--turf)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function MembershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Membership & pricing"
        title={
          <>
            Pick your pace. <span className="italic text-turf-bright">Play your way.</span>
          </>
        }
        intro="No lock-ins, no fine print. Walk on and pay per game, or join the club and unlock priority courts, discounts and league entry."
      />

      {/* Membership tiers */}
      <Section className="py-20 lg:py-28">
        <Stagger className="grid gap-6 lg:grid-cols-3">
          {MEMBERSHIPS.map((m) => (
            <StaggerItem key={m.id}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  m.featured
                    ? "border-turf bg-navy text-canvas shadow-[0_30px_60px_-30px_rgba(10,31,68,0.6)]"
                    : "border-line bg-paper"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl">{m.name}</h2>
                  {m.featured && <Pill tone="turf">Most popular</Pill>}
                </div>
                <p className={`mt-1 text-sm ${m.featured ? "text-white/60" : "text-ink-soft"}`}>
                  {m.tagline}
                </p>

                <div className="mt-8 flex items-baseline gap-2 border-b border-current/10 pb-8">
                  <span className="font-display text-4xl">{m.price}</span>
                  <span className={`text-sm ${m.featured ? "text-white/50" : "text-ink-soft"}`}>
                    {m.cadence}
                  </span>
                </div>

                <ul className="mt-8 flex-1 space-y-4 text-sm">
                  {m.perks.map((perk) => (
                    <li key={perk} className="flex gap-3">
                      <Check />
                      <span className={m.featured ? "text-white/85" : "text-ink-soft"}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    href="/book"
                    variant={m.featured ? "turf" : "outline"}
                    className="w-full"
                  >
                    {m.id === "casual" ? "Book a court" : `Join as ${m.name}`}
                    <ArrowIcon />
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <CourtLineDivider className="mt-24" />
      </Section>

      {/* Court rates */}
      <Section className="pb-24 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Court rates</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">
                Honest, hourly pricing.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
                Off-peak runs from opening until 5 PM. Peak is 5 PM – 11 PM, when the
                lights come on and the club fills up. Members save on every slot.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex gap-4">
                <Pill tone="navy">Off-peak · before 5 PM</Pill>
                <Pill tone="turf">Peak · 5–11 PM</Pill>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-line bg-paper">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-line text-xs uppercase tracking-wider text-ink-soft/70">
                      <th className="px-6 py-4 font-medium">Court</th>
                      <th className="px-6 py-4 font-medium">Session</th>
                      <th className="px-6 py-4 text-right font-medium">Off-peak</th>
                      <th className="px-6 py-4 text-right font-medium">Peak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING.map((row) => (
                      <tr
                        key={row.court}
                        className="border-b border-line last:border-0 transition-colors hover:bg-canvas-2/50"
                      >
                        <td className="font-display px-6 py-5 text-lg">{row.court}</td>
                        <td className="px-6 py-5 text-sm text-ink-soft">{row.duration}</td>
                        <td className="px-6 py-5 text-right font-medium">
                          {row.offPeak} <span className="text-xs text-ink-soft">EGP</span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <span className="font-display text-lg text-turf">{row.peak}</span>{" "}
                          <span className="text-xs text-ink-soft">EGP</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-xs text-ink-soft">
                Prices per court, per session. Rackets and balls available to rent at the
                desk. Group clinics and coaching priced separately.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
