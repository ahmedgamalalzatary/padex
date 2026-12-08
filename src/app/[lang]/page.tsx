import Image from "next/image";
import { Link } from "@/i18n/client";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/marquee";
import { CourtCard } from "@/components/court-card";
import { CourtLineDivider } from "@/components/court-lines";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon, Pill } from "@/components/ui";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata("/");

export default async function HomePage({ params }: LangProps) {
  const { t, COURTS, FEATURES, PROGRAMS, MEMBERSHIPS, LOUNGE } = await pageI18n(params);

  return (
    <>
      <Hero />

      {/* Marquee band */}
      <div className="border-y border-line bg-navy py-6 text-canvas">
        <Marquee items={[t("Padel"), t("Football"), t("Coaching"), t("Leagues"), t("Community")]} />
      </div>

      {/* Intro statement */}
      <Section className="py-24 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <Eyebrow>{t("The club")}</Eyebrow>
            </Reveal>
          </div>
          <div className="lg:col-span-9">
            <Reveal delay={0.1}>
              <p className="font-display text-2xl font-light leading-[1.3] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {t("PadeX is El Sheikh Zayed's newest sports community — a place built around the")} <span className="italic text-turf">{t("click of the ball")}</span>{t(", the floodlit night, and the people you'll keep coming back to play with.")}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Button href="/about" variant="outline">
                  {t("Our story")} <ArrowIcon />
                </Button>
                <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
                  {t("Two padel courts, one football field, a coaching academy, leagues, and a clubhouse café — all under one roof.")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <CourtLineDivider className="mt-24" />
      </Section>

      {/* Courts */}
      <Section className="py-12 lg:py-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <Eyebrow>{t("Three ways to play")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md max-w-xl">
                {t("Courts engineered for the love of the game.")}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Button href="/courts" variant="ghost">
              {t("All courts")} <ArrowIcon />
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURTS.map((court, i) => (
            <CourtCard key={court.id} court={court} index={i} />
          ))}
        </div>
      </Section>

      {/* Why PadeX — features */}
      <section className="relative mt-12 overflow-hidden bg-navy py-24 text-canvas lg:py-32">
        <div className="court-grid absolute inset-0 opacity-[0.06]" aria-hidden />
        <div
          className="pointer-events-none absolute -start-32 top-1/3 size-96 rounded-full bg-turf/20 blur-[130px]"
          aria-hidden
        />
        <Section>
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow className="text-turf-bright">{t("Why PadeX")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">
                {t("A serious club that never takes itself too seriously.")}
              </h2>
            </Reveal>
          </div>

          <Stagger className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <StaggerItem
                key={f.title}
                className="group bg-navy p-8 transition-colors duration-500 hover:bg-navy-deep"
              >
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-5xl text-turf-bright">{f.metric}</span>
                  <span className="text-sm text-white/50">{f.unit}</span>
                </div>
                <h3 className="font-display mt-6 text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      </section>

      {/* Academy + leagues teaser */}
      <Section className="py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={PROGRAMS[0].image}
                  alt={t("Padel coaching")}
                  width={900}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -end-4 max-w-[14rem] rounded-2xl border border-line bg-paper p-5 shadow-xl sm:-end-6">
                <p className="font-display text-3xl text-turf"><bdi dir="ltr">{t("+1.2k")}</bdi></p>
                <p className="mt-1 text-sm text-ink-soft">
                  {t("players in our leagues & socials this season.")}
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{t("Academy & leagues")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">
                {t("Get better. Compete. Belong.")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
                {t("From first-timers to the Night League ladder, there's always a next level at PadeX. Certified coaches, structured clinics, and weekly competition that keeps the club buzzing after dark.")}
              </p>
            </Reveal>

            <Stagger className="mt-8 space-y-3">
              {PROGRAMS.map((p) => (
                <StaggerItem key={p.id}>
                  <div className="flex items-center justify-between gap-4 border-b border-line py-4">
                    <div>
                      <h3 className="font-display text-lg">{p.name}</h3>
                      <p className="text-sm text-ink-soft">{p.level}</p>
                    </div>
                    <span className="whitespace-nowrap text-sm font-medium text-turf">
                      {p.price}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15}>
              <div className="mt-8">
                <Button href="/academy" variant="solid">
                  {t("Academy & leagues")} <ArrowIcon />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Lounge strip */}
      <section className="relative overflow-hidden">
        <div className="relative h-[60vh] min-h-[420px] w-full">
          <Image
            src={LOUNGE.image}
            alt={t("The PadeX lounge")}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-navy-deep/90 via-navy-deep/60 to-transparent" />
          <Section className="relative flex h-full items-center">
            <div className="max-w-lg text-canvas">
              <Reveal>
                <Eyebrow className="text-turf-bright">{t("Off the court")}</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display mt-4 display-md">{LOUNGE.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 leading-relaxed text-white/75">{LOUNGE.body}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-7 flex flex-wrap gap-2">
                  {LOUNGE.items.map((i) => (
                    <Pill key={i.name} tone="turf">
                      {i.name}
                    </Pill>
                  ))}
                </div>
              </Reveal>
            </div>
          </Section>
        </div>
      </section>

      {/* Membership teaser */}
      <Section className="py-24 lg:py-32">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>{t("Membership")}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-4 display-md max-w-2xl">
              {t("Play more, pay less, belong fully.")}
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {MEMBERSHIPS.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-8 ${
                  m.featured
                    ? "border-turf bg-navy text-canvas"
                    : "border-line bg-paper"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl">{m.name}</h3>
                  {m.featured && <Pill tone="turf">{t("Most popular")}</Pill>}
                </div>
                <p
                  className={`mt-1 text-sm ${
                    m.featured ? "text-white/60" : "text-ink-soft"
                  }`}
                >
                  {m.tagline}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl">{m.price}</span>
                  <span
                    className={`text-sm ${m.featured ? "text-white/50" : "text-ink-soft"}`}
                  >
                    {m.cadence}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {m.perks.slice(0, 4).map((perk) => (
                    <li key={perk} className="flex gap-2.5">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-turf" />
                      <span className={m.featured ? "text-white/80" : "text-ink-soft"}>
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/membership"
                  className={`mt-8 inline-flex items-center gap-2 text-sm font-medium ${
                    m.featured ? "text-turf-bright" : "text-navy hover:text-turf"
                  }`}
                >
                  {t("See plan")} <ArrowIcon />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
