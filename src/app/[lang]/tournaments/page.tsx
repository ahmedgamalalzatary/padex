import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon, Pill } from "@/components/ui";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/tournaments",
  "Tournaments",
  "Weekly EA FC leagues, fight-game brackets, monthly showdowns and birthday parties at GG Lounge.",
);

function TrendIcon({ trend }: { trend: "up" | "down" | "same" }) {
  if (trend === "same")
    return <span className="text-ink-soft/50">–</span>;
  const up = trend === "up";
  return (
    <span className={up ? "text-neon" : "text-clay"} style={{ color: up ? "var(--neon)" : "#c2613b" }}>
      <svg viewBox="0 0 12 12" className="size-3.5" fill="none">
        <path
          d={up ? "M6 2v8M3 5l3-3 3 3" : "M6 10V2M3 7l3 3 3-3"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default async function TournamentsPage({ params }: LangProps) {
  const { t, PROGRAMS, TOURNAMENTS, LEAGUE_STANDINGS } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("Tournaments & events")}
        title={
          <>
            {t("Bring your main.")} <span className="italic text-neon-bright">{t("Leave with the trophy.")}</span>
          </>
        }
        intro={t("Whether you play twice a year or every night, GG Lounge has a bracket with your name on it. Sign up at the desk or book a station and join on the night.")}
      />

      {/* Programs */}
      <Section className="py-20 lg:py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <Eyebrow>{t("Events")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md max-w-lg">
                {t("Something on every week.")}
              </h2>
            </Reveal>
          </div>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((p) => (
            <StaggerItem key={p.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <Pill tone="neon">{p.level}</Pill>
                  <h3 className="font-display mt-4 text-2xl">{p.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                    {p.body}
                  </p>
                  <p className="font-display mt-5 text-xl text-neon">{p.price}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Standings + tournaments */}
      <section className="relative overflow-hidden bg-night py-20 text-canvas lg:py-28">
        <div className="pixel-grid absolute inset-0 opacity-[0.06]" aria-hidden />
        <Section className="relative grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Standings */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow className="text-neon-bright">{t("Weekly League · Live table")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">{t("The ladder.")}</h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/45">
                      <th className="py-3 ps-5 text-start font-medium">#</th>
                      <th className="py-3 text-start font-medium">{t("Team")}</th>
                      <th className="py-3 text-center font-medium">{t("P")}</th>
                      <th className="py-3 text-center font-medium">{t("W")}</th>
                      <th className="py-3 text-center font-medium">{t("Pts")}</th>
                      <th className="py-3 pe-5 text-center font-medium">{t("Form")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LEAGUE_STANDINGS.map((s) => (
                      <tr
                        key={s.rank}
                        className={`border-b border-white/5 transition-colors hover:bg-white/5 ${
                          s.rank === 1 ? "bg-neon/10" : ""
                        }`}
                      >
                        <td className="py-4 ps-5">
                          <span
                            className={`font-display text-lg ${
                              s.rank === 1 ? "text-neon-bright" : "text-white/70"
                            }`}
                          >
                            {s.rank}
                          </span>
                        </td>
                        <td className="py-4 font-medium text-white">{s.team}</td>
                        <td className="py-4 text-center text-white/60">{s.played}</td>
                        <td className="py-4 text-center text-white/60">{s.won}</td>
                        <td className="py-4 text-center font-display text-lg text-white">
                          {s.points}
                        </td>
                        <td className="py-4 pe-5 text-center">
                          <span className="inline-flex justify-center">
                            <TrendIcon trend={s.trend} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>

          {/* Tournaments */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow className="text-neon-bright">{t("What's on")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">{t("Fixtures.")}</h2>
            </Reveal>

            <Stagger className="mt-10 space-y-4">
              {TOURNAMENTS.map((t) => (
                <StaggerItem key={t.name}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-neon/40">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl">{t.name}</h3>
                      <span className="rounded-full bg-neon/15 px-3 py-1 text-xs font-medium text-neon-bright">
                        {t.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/50">{t.cadence}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{t.detail}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15}>
              <div className="mt-8">
                <Button href="/book" variant="neon">
                  {t("Book a station")} <ArrowIcon />
                </Button>
              </div>
            </Reveal>
          </div>
        </Section>
      </section>
    </>
  );
}
