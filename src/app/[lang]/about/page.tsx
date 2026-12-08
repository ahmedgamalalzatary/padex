import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon } from "@/components/ui";
import { CourtLineDivider } from "@/components/court-lines";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/about",
  "About",
  "PadeX Club is the newest sports community in El Sheikh Zayed — built around padel, football, and the people who play.",
);

const VALUES = [
  {
    title: "Community over everything",
    body: "We measure success in friendships made on the court, not just slots booked. The club exists to bring Zayed together.",
  },
  {
    title: "Tournament standards",
    body: "Crystal courts, pro turf and broadcast lighting. If it's good enough for the finals, it's the baseline for a Tuesday night.",
  },
  {
    title: "Always open, always warm",
    body: "Eighteen hours a day, a welcome at the desk, and a café that knows your order. The little things are the whole thing.",
  },
] as const;

export default async function AboutPage({ params }: LangProps) {
  const { t, LOUNGE, STATS } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("About PadeX")}
        title={
          <>
            {t("Built in Zayed,")} <span className="italic text-turf-bright">{t("for Zayed.")}</span>
          </>
        }
        intro={t("What started as two courts and a floodlight has grown into the area's most alive sports community.")}
      />

      {/* Story */}
      <Section className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{t("Our story")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">
                {t("The sound that started it all.")}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  {t("Padel arrived in Egypt and something clicked — literally. That sharp pop of a ball off glass became the soundtrack of evenings across Cairo. We wanted Sheikh Zayed to have a home for it that felt less like a facility and more like a club.")}
                </p>
                <p>
                  {t("So we built PadeX: two glass-walled padel courts, a floodlit football field, a coaching academy, and a clubhouse café — all designed for the hours after work when the city wants to move. No stuffiness, no membership gatekeeping. Just great courts and good people.")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stat band */}
        <Stagger className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <StaggerItem key={s.label} className="bg-canvas p-8 text-center">
              <p className="font-display text-4xl text-navy sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-ink-soft">
                {s.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Lounge feature */}
      <section className="relative overflow-hidden bg-navy py-20 text-canvas lg:py-28">
        <div className="court-grid absolute inset-0 opacity-[0.06]" aria-hidden />
        <Section className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-3xl">
              <Image
                src={LOUNGE.image}
                alt={LOUNGE.title}
                width={1100}
                height={800}
                className="aspect-[5/4] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow className="text-turf-bright">{t("The clubhouse")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">{LOUNGE.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">{LOUNGE.body}</p>
            </Reveal>
            <Stagger className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {LOUNGE.items.map((item) => (
                <StaggerItem key={item.name} className="bg-navy p-5">
                  <h3 className="font-display text-lg">{item.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{item.note}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Section>
      </section>

      {/* Values */}
      <Section className="py-20 lg:py-28">
        <Reveal>
          <Eyebrow>{t("What we believe")}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mt-4 display-md max-w-2xl">
            {t("Three things we'll never compromise on.")}
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-10 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <StaggerItem key={v.title}>
              <div className="border-t-2 border-turf pt-6">
                <span className="font-display text-2xl text-turf">0{i + 1}</span>
                <h3 className="font-display mt-3 text-xl">{t(v.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t(v.body)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <CourtLineDivider className="mt-24" />

        <Reveal>
          <div className="mt-16 flex flex-col items-center gap-6 text-center">
            <h2 className="font-display display-md max-w-xl">
              {t("Come see it for yourself.")}
            </h2>
            <Button href="/book" variant="turf">
              {t("Book your first game")} <ArrowIcon />
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
