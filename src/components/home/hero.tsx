"use client";

import Image from "next/image";
import { Link, useI18n } from "@/i18n/client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { WordReveal } from "@/components/motion-primitives";
import { ArrowIcon } from "@/components/ui";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { t, STATS } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-navy-deep">
      {/* Background image */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=2400&q=80"
          alt={t("Padel court at night")}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/55 to-navy-deep/70" />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-navy-deep/80 to-transparent" />
      </motion.div>

      {/* court grid texture */}
      <div className="court-grid absolute inset-0 opacity-[0.08]" aria-hidden />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative mx-auto flex h-full max-w-[88rem] flex-col justify-end px-6 pb-16 sm:px-10 lg:px-16 lg:pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex items-center gap-3 text-white/80"
        >
          <span className="size-1.5 rounded-full bg-turf-bright" />
          <span className="eyebrow">{t("Newest Sports Community · El Sheikh Zayed")}</span>
        </motion.div>

        <h1 className="font-display mt-6 max-w-5xl text-white display-xl font-light">
          <WordReveal text={t("Where Zayed")} delay={0.15} />
          <br />
          <span className="italic text-turf-bright">
            <WordReveal text={t("comes to play.")} delay={0.4} />
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
          className="mt-8 flex flex-col gap-8"
        >
          <p className="max-w-md text-lg leading-relaxed text-white/75">
            {t("Two glass-walled padel courts and a floodlit football field — open until 2 AM, every night. Book in three taps.")}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 rounded-full bg-turf px-8 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-turf-bright hover:-translate-y-0.5"
            >
              {t("Book a court")}
              <ArrowIcon />
            </Link>
            <Link
              href="/courts"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-navy"
            >
              {t("Explore the courts")}
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
          className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-3xl text-white sm:text-4xl">{s.value}</dt>
              <dd className="mt-1 text-xs uppercase tracking-wider text-white/55">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity: fade }}
        className="absolute bottom-8 end-8 hidden flex-col items-center gap-2 text-white/50 lg:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em] [writing-mode:vertical-lr] rtl:hidden">
          {t("Scroll")}
        </span>
        <motion.span
          animate={{ height: [12, 28, 12] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px bg-white/40"
        />
      </motion.div>
    </section>
  );
}
