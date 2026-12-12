import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon } from "@/components/ui";
import { ControllerDivider } from "@/components/controller-lines";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/stations",
  "Stations",
  "PS5 solo pods, private couch rooms and a 120-inch event arena at GG Lounge, El Sheikh Zayed. Book by the hour.",
);

export default async function StationsPage({ params }: LangProps) {
  const { t, STATIONS } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("The stations")}
        title={
          <>
            {t("Three setups.")} <span className="italic text-neon-bright">{t("Zero waiting.")}</span>
          </>
        }
        intro={t("Every station at GG Lounge runs the latest PlayStation with fresh controllers and the full game library. Pick your setup, choose your hours — it's ready when you walk in.")}
      />

      {/* Alternating editorial showcase */}
      <Section className="py-20 lg:py-28">
        <div className="space-y-24 lg:space-y-36">
          {STATIONS.map((station, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={station.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={reversed ? "lg:order-2" : ""}>
                  <div className="group relative overflow-hidden rounded-3xl">
                    <Image
                      src={station.image}
                      alt={station.name}
                      width={1200}
                      height={900}
                      className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-deep/40 to-transparent" />
                    <span className="absolute start-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-wider text-night backdrop-blur">
                      {t(station.kind)}
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className={reversed ? "lg:order-1" : ""}>
                  <div>
                    <Eyebrow>{station.tagline}</Eyebrow>
                    <h2 className="font-display mt-4 display-md">{station.name}</h2>
                    <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
                      {station.description}
                    </p>

                    <dl className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-8">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          {t("Screen")}
                        </dt>
                        <dd className="font-display mt-1 text-lg">{station.screen}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          {t("Capacity")}
                        </dt>
                        <dd className="font-display mt-1 text-lg">{station.capacity}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          {t("Day rate")}
                        </dt>
                        <dd className="font-display mt-1 text-lg">
                          {t("{n} EGP / hr", { n: station.rate.offPeak })}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          {t("Prime time")}
                        </dt>
                        <dd className="font-display mt-1 text-lg text-neon">
                          {t("{n} EGP / hr", { n: station.rate.peak })}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {station.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-soft"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8">
                      <Button href={`/book?station=${station.id}`} variant="solid">
                        {t("Book {name}", { name: station.name })} <ArrowIcon />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>

        <ControllerDivider className="mt-28" />
      </Section>
    </>
  );
}
