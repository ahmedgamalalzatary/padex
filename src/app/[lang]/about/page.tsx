import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon } from "@/components/ui";
import { ControllerDivider } from "@/components/controller-lines";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/about",
  "About",
  "GG Lounge is the PlayStation lounge in El Sheikh Zayed — built around great setups, fair hourly prices and the people who play.",
);

const VALUES = [
  {
    title: "Community over everything",
    body: "We measure success in rivalries and friendships made on the couch, not just hours booked. The lounge exists to bring Zayed together.",
  },
  {
    title: "Tournament standards",
    body: "Fresh controllers, low-latency screens and every top release installed. If it's good enough for a final, it's the baseline for a Tuesday night.",
  },
  {
    title: "Always open, always fair",
    body: "Sixteen hours a day, honest hourly prices, and a snack bar that knows your order. The little things are the whole thing.",
  },
] as const;

export default async function AboutPage({ params }: LangProps) {
  const { t, LOUNGE, STATS } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("About GG Lounge")}
        title={
          <>
            {t("Built by gamers,")} <span className="italic text-neon-bright">{t("for gamers.")}</span>
          </>
        }
        intro={t("What started as four consoles and a borrowed sofa has grown into the area's favourite place to play.")}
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
                {t("The match that started it all.")}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  {t("Every neighbourhood in Egypt has a PlayStation café story — the late-night FIFA final, the friend who never passes, the rematch that went on till sunrise. We wanted Sheikh Zayed to have a place for those nights that felt clean, comfortable and properly set up.")}
                </p>
                <p>
                  {t("So we built GG Lounge: solo pods, private couch rooms, a neon event arena and a snack bar — all bookable by the hour, online, in under a minute. No waiting for a free screen, no worn-out controllers. Just great setups and good company.")}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stat band */}
        <Stagger className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s) => (
            <StaggerItem key={s.label} className="bg-canvas p-8 text-center">
              <p className="font-display text-4xl text-night sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-ink-soft">
                {s.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Lounge feature */}
      <section className="relative overflow-hidden bg-night py-20 text-canvas lg:py-28">
        <div className="pixel-grid absolute inset-0 opacity-[0.06]" aria-hidden />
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
              <Eyebrow className="text-neon-bright">{t("The lounge")}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-4 display-md">{LOUNGE.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">{LOUNGE.body}</p>
            </Reveal>
            <Stagger className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {LOUNGE.items.map((item) => (
                <StaggerItem key={item.name} className="bg-night p-5">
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
              <div className="border-t-2 border-neon pt-6">
                <span className="font-display text-2xl text-neon">0{i + 1}</span>
                <h3 className="font-display mt-3 text-xl">{t(v.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t(v.body)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <ControllerDivider className="mt-24" />

        <Reveal>
          <div className="mt-16 flex flex-col items-center gap-6 text-center">
            <h2 className="font-display display-md max-w-xl">
              {t("Come see it for yourself.")}
            </h2>
            <Button href="/book" variant="neon">
              {t("Book your first session")} <ArrowIcon />
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
