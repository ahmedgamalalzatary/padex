"use client";

import { Link, useI18n } from "@/i18n/client";
import { localePath, stripLocale } from "@/i18n/config";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowIcon } from "./ui";

export function Navbar() {
  const { t, locale, NAV_LINKS } = useI18n();
  const pathname = stripLocale(usePathname());
  const otherLocale = locale === "ar" ? "en" : "ar";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Solid bar everywhere except the very top of the home page.
  const solid = scrolled || !isHome || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-line bg-canvas/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[88rem] items-center justify-between px-6 py-3.5 sm:px-10 lg:px-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3" aria-label={t("PadeX Club home")}>
            <span
              className={`relative grid size-10 place-items-center overflow-hidden rounded-xl transition-colors ${
                solid ? "bg-navy" : "bg-navy/90 ring-1 ring-white/15"
              }`}
            >
              <Image
                src="/logo.jpeg"
                alt="PadeX Club"
                width={40}
                height={40}
                className="size-full object-cover"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-lg font-semibold tracking-tight transition-colors ${
                  solid ? "text-ink" : "text-white"
                }`}
              >
                PadeX
              </span>
              <span
                className={`text-[0.6rem] font-medium uppercase tracking-[0.3em] transition-colors ${
                  solid ? "text-ink-soft" : "text-white/70"
                }`}
              >
                Club
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-underline text-sm font-medium transition-colors ${
                    solid ? "text-ink-soft hover:text-ink" : "text-white/80 hover:text-white"
                  } ${active ? (solid ? "!text-ink" : "!text-white") : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Full page load: the document's lang and dir change */}
            <a
              href={localePath(otherLocale, pathname)}
              lang={otherLocale}
              hrefLang={otherLocale}
              className={`px-2 py-2 text-sm font-medium transition-colors ${
                solid ? "text-ink-soft hover:text-ink" : "text-white/80 hover:text-white"
              }`}
            >
              {otherLocale === "ar" ? "العربية" : "English"}
            </a>
            <Link
              href="/book"
              className={`group hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 sm:inline-flex ${
                solid
                  ? "bg-navy text-canvas hover:bg-turf"
                  : "bg-white text-navy hover:bg-turf hover:text-white"
              }`}
            >
              {t("Book a court")}
              <ArrowIcon />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              className={`relative z-50 grid size-10 place-items-center rounded-full lg:hidden ${
                solid ? "text-ink" : "text-white"
              }`}
              aria-label={t("Toggle menu")}
            >
              <span className="flex flex-col gap-1.5">
                <motion.span
                  animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 w-6 origin-center bg-current"
                />
                <motion.span
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-0.5 w-6 bg-current"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="block h-0.5 w-6 origin-center bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-deep lg:hidden"
          >
            <div className="court-grid absolute inset-0 opacity-10" />
            <div className="relative flex h-full flex-col justify-center px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: locale === "ar" ? 30 : -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={link.href}
                    className="font-display block border-b border-white/10 py-5 text-3xl text-white"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-turf px-7 py-4 text-base font-medium text-white"
                >
                  {t("Book a court")} <ArrowIcon />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
