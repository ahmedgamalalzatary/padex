import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/motion-primitives";
import { Section, Button, ArrowIcon } from "@/components/ui";
import { pageI18n, pageMetadata, type LangProps } from "@/i18n/server";

export const generateMetadata = pageMetadata(
  "/contact",
  "Contact & Find Us",
  "Find GG Lounge in El Sheikh Zayed. Call, message on WhatsApp, or just walk in — open daily until 2 AM.",
);

const HOURS = [
  { day: "Every day", time: "10:00 AM – 2:00 AM" },
  { day: "Prime time", time: "6:00 PM – 12:00 AM" },
  { day: "Tournament nights", time: "Tue · Thu · Fri" },
] as const;

export default async function ContactPage({ params }: LangProps) {
  const { t, CLUB } = await pageI18n(params);

  return (
    <>
      <PageHeader
        eyebrow={t("Contact & find us")}
        title={
          <>
            {t("Let's get you")} <span className="italic text-neon-bright">{t("on the sofa.")}</span>
          </>
        }
        intro={t("Booking is fastest online, but we're always a call or a message away. The desk is staffed every hour we're open.")}
      />

      <Section className="py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-10">
                <ContactBlock
                  label={t("Call or WhatsApp")}
                  value={CLUB.phone}
                  href={CLUB.phoneHref}
                  cta={t("Message on WhatsApp")}
                  ctaHref={CLUB.whatsapp}
                />
                <ContactBlock label={t("Email")} value={CLUB.email} href={`mailto:${CLUB.email}`} />

                <div>
                  <p className="eyebrow text-ink-soft">{t("Where")}</p>
                  <address className="font-display mt-3 text-2xl not-italic leading-snug">
                    {CLUB.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div>
                  <p className="eyebrow text-ink-soft">{t("Follow")}</p>
                  <div className="mt-3 flex gap-4">
                    <a
                      href={CLUB.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline font-display text-xl hover:text-neon"
                    >
                      {t("Instagram")}
                    </a>
                    <a
                      href={CLUB.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline font-display text-xl hover:text-neon"
                    >
                      {t("Facebook")}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hours + map */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl border border-line bg-paper">
                <div className="border-b border-line p-7">
                  <p className="eyebrow text-ink-soft">{t("Opening hours")}</p>
                  <ul className="mt-5 space-y-3">
                    {HOURS.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between border-b border-line/60 pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-ink-soft">{t(h.day)}</span>
                        <span className="font-display text-lg">{t(h.time)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Map placeholder — stylised pixel grid */}
                <div className="relative h-72 bg-night">
                  <div className="pixel-grid absolute inset-0 opacity-20" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-canvas">
                    <span className="relative flex size-4">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-bright opacity-60" />
                      <span className="relative inline-flex size-4 rounded-full bg-neon" />
                    </span>
                    <p className="font-display mt-4 text-xl">GG Lounge</p>
                    <p className="text-sm text-white/60">{CLUB.location}</p>
                    <a
                      href="https://maps.google.com/?q=El+Sheikh+Zayed"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm transition-colors hover:bg-white hover:text-night"
                    >
                      {t("Open in Maps")} <ArrowIcon />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-neon/30 bg-neon/5 p-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl">{t("Rather just book?")}</h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {t("Pick a station and your hours in under a minute.")}
                  </p>
                </div>
                <Button href="/book" variant="neon">
                  {t("Book a station")} <ArrowIcon />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}

function ContactBlock({
  label,
  value,
  href,
  cta,
  ctaHref,
}: {
  label: string;
  value: string;
  href: string;
  cta?: string;
  ctaHref?: string;
}) {
  return (
    <div>
      <p className="eyebrow text-ink-soft">{label}</p>
      <a href={href} className="font-display mt-3 block text-2xl hover:text-neon">
        <bdi dir="ltr">{value}</bdi>
      </a>
      {cta && ctaHref && (
        <a
          href={ctaHref}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-neon hover:underline"
        >
          {cta} <ArrowIcon className="size-3.5" />
        </a>
      )}
    </div>
  );
}
