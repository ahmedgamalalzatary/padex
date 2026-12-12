import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon, Pill } from "@/components/ui";
import { ControllerDivider } from "@/components/controller-lines";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/membership",
  "Passes & Pricing",
  "Pay per hour or grab a monthly pass. Clear day and prime-time hourly rates for every PlayStation station at GG Lounge.",
);

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="8" fill="var(--neon)" opacity="0.12" />
      <path
        d="M5 8.2l2 2 4-4.4"
        stroke="var(--neon)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function MembershipPage({ params }: LangProps) {
  const { t, MEMBERSHIPS, PRICING } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("Passes & pricing")}
        title={
          <>
            {t("Pick your pace.")} <span className="italic text-neon-bright">{t("Play your way.")}</span>
          </>
        }
        intro={t("No lock-ins, no fine print. Pay by the hour, or grab a monthly pass for bundled hours, discounts and free tournament entry.")}
      />

      {/* Membership tiers */}
      <Section className="py-20 lg:py-28">
        <Stagger className="grid gap-6 lg:grid-cols-3">
          {MEMBERSHIPS.map((m) => (
            <StaggerItem key={m.id}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  m.featured
                    ? "border-neon bg-night text-canvas shadow-[0_30px_60px_-30px_rgba(10,31,68,0.6)]"
                    : "border-line bg-paper"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl">{m.name}</h2>
                  {m.featured && <Pill tone="neon">{t("Most popular")}</Pill>}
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
                    variant={m.featured ? "neon" : "outline"}
                    className="w-full"
                  >
                    {m.id === "casual" ? t("Book a station") : t("Get the {name}", { name: m.name })}
                    <ArrowIcon />
                  </Button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <ControllerDivider className="mt-24" />
      </Section>

      {/* Hourly rates */}
      <Section className="pb-24 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>{t("Hourly rates")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">
                {t("Pay only for the hours you play.")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm leading-relaxed text-ink-soft">
                {t("Day rate runs from opening until 6 PM and again after midnight. Prime time is 6 PM – midnight, when the lounge fills up. Every hour is priced on its own, and pass holders save on all of them.")}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex gap-4">
                <Pill tone="night">{t("Day rate · before 6 PM")}</Pill>
                <Pill tone="neon">{t("Prime time · 6 PM – 12 AM")}</Pill>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-line bg-paper">
                <table className="w-full text-start">
                  <thead>
                    <tr className="border-b border-line text-xs uppercase tracking-wider text-ink-soft/70">
                      <th className="px-6 py-4 text-start font-medium">{t("Station")}</th>
                      <th className="px-6 py-4 text-start font-medium">{t("Screen")}</th>
                      <th className="px-6 py-4 text-end font-medium">{t("Day / hr")}</th>
                      <th className="px-6 py-4 text-end font-medium">{t("Prime / hr")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING.map((row) => (
                      <tr
                        key={row.station}
                        className="border-b border-line last:border-0 transition-colors hover:bg-canvas-2/50"
                      >
                        <td className="font-display px-6 py-5 text-lg">{row.station}</td>
                        <td className="px-6 py-5 text-sm text-ink-soft">{row.screen}</td>
                        <td className="px-6 py-5 text-end font-medium">
                          {row.offPeak} <span className="text-xs text-ink-soft">{t("EGP")}</span>
                        </td>
                        <td className="px-6 py-5 text-end">
                          <span className="font-display text-lg text-neon">{row.peak}</span>{" "}
                          <span className="text-xs text-ink-soft">{t("EGP")}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-xs text-ink-soft">
                {t("Prices per station, per hour, for the whole group. Every game in the library is included. Snacks and tournament entry are priced separately.")}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
