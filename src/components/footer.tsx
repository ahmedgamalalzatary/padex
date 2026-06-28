import Link from "next/link";
import { CLUB, NAV_LINKS } from "@/lib/data";
import { ArrowIcon } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-canvas">
      <div className="court-grid absolute inset-0 opacity-[0.07]" aria-hidden />
      {/* glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-turf/20 blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[88rem] px-6 sm:px-10 lg:px-16">
        {/* CTA band */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-turf-bright">Your court is waiting</p>
            <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Ready to play?
            </h2>
          </div>
          <Link
            href="/book"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-turf px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-turf-bright hover:-translate-y-0.5"
          >
            Book your game
            <ArrowIcon />
          </Link>
        </div>

        {/* Link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-semibold tracking-tight">
              PadeX<span className="text-turf-bright">.</span>
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              The newest sports community in El Sheikh Zayed. Two padel courts, one
              football field, and a clubhouse that never wants you to leave.
            </p>
          </div>

          <div>
            <p className="eyebrow text-white/40">Explore</p>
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
            <p className="eyebrow text-white/40">Visit</p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {CLUB.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li className="pt-2 text-white/50">{CLUB.hoursLabel}</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">Connect</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={CLUB.phoneHref} className="link-underline text-white/75 hover:text-white">
                  {CLUB.phone}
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
                <a href={CLUB.instagram} target="_blank" rel="noreferrer" className="text-white/60 hover:text-turf-bright">
                  Instagram
                </a>
                <a href={CLUB.facebook} target="_blank" rel="noreferrer" className="text-white/60 hover:text-turf-bright">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PadeX Club · El Sheikh Zayed, Giza.</p>
          <p>
            Designed as a concept demo. Not affiliated with the real club — built to
            showcase the experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
