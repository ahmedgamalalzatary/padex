"use client";

import { Link, useI18n } from "@/i18n/client";
import { ArrowIcon } from "./ui";

export function Footer() {
  const { t, CLUB, NAV_LINKS } = useI18n();

  return (
    <footer className="relative overflow-hidden bg-night-deep text-canvas">
      <div className="pixel-grid absolute inset-0 opacity-[0.07]" aria-hidden />
      {/* glow */}
      <div
        className="pointer-events-none absolute -top-40 end-0 h-96 w-96 rounded-full bg-neon/20 blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[88rem] px-6 sm:px-10 lg:px-16">
        {/* CTA band */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-neon-bright">{t("Your controller is charged")}</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              {t("Ready to play?")}
            </h2>
          </div>
          <Link
            href="/book"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-neon px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-neon-bright hover:-translate-y-0.5"
          >
            {t("Book your game")}
            <ArrowIcon />
          </Link>
        </div>

        {/* Link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span dir="ltr" className="font-display inline-block text-2xl font-semibold tracking-tight">
              GG<span className="text-neon-bright"> Lounge</span>
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {t("The PlayStation lounge in El Sheikh Zayed. Solo pods, private rooms, an event arena and a snack bar that delivers to your seat.")}
            </p>
          </div>

          <div>
            <p className="eyebrow text-white/40">{t("Explore")}</p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-underline text-sm text-white/75 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">{t("Visit")}</p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {CLUB.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li className="pt-2 text-white/50">{CLUB.hoursLabel}</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">{t("Connect")}</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={CLUB.phoneHref} className="link-underline text-white/75 hover:text-white">
                  <bdi dir="ltr">{CLUB.phone}</bdi>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLUB.email}`}
                  className="link-underline text-white/75 hover:text-white"
                >
                  {CLUB.email}
                </a>
              </li>
              <li className="flex gap-4 pt-2">
                <a href={CLUB.instagram} target="_blank" rel="noreferrer" className="text-white/60 hover:text-neon-bright">
                  {t("Instagram")}
                </a>
                <a href={CLUB.facebook} target="_blank" rel="noreferrer" className="text-white/60 hover:text-neon-bright">
                  {t("Facebook")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("© {year} GG Lounge · El Sheikh Zayed, Giza.", { year: new Date().getFullYear() })}</p>
          <p>
            {t("Designed as a concept demo. Not affiliated with Sony Interactive Entertainment. PlayStation and PS5 are trademarks of their owners.")}
          </p>
        </div>
      </div>
    </footer>
  );
}
