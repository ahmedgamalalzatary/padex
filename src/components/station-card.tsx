"use client";

import Image from "next/image";
import { Link, useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import type { Station } from "@/lib/data";
import { ArrowIcon } from "./ui";

export function StationCard({ station, index = 0 }: { station: Station; index?: number }) {
  const { t } = useI18n();
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-paper"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={station.image}
          alt={station.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-deep/75 via-transparent to-transparent" />
        <span className="absolute start-4 top-4 rounded-full bg-neon/90 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider text-white backdrop-blur-md">
          {t(station.kind)}
        </span>
        <span className="absolute end-4 top-4 rounded-full bg-night-deep/70 px-3 py-1 text-[0.7rem] font-medium text-white backdrop-blur-md">
          {t("From {n} EGP / hr", { n: station.rate.offPeak })}
        </span>
        <div className="absolute bottom-4 start-4">
          <p className="text-xs uppercase tracking-[0.2em] text-white/70">{station.tagline}</p>
          <h3 className="font-display text-2xl text-white">{station.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed text-ink-soft">{station.description}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft/70">{t("Screen")}</dt>
            <dd className="mt-0.5 text-ink">{station.screen}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-soft/70">{t("Players")}</dt>
            <dd className="mt-0.5 text-ink">{station.capacity}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          {station.features.map((f) => (
            <span
              key={f}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-soft"
            >
              {f}
            </span>
          ))}
        </div>

        <Link
          href={`/book?station=${station.id}`}
          className="group/btn mt-6 inline-flex items-center gap-2 text-sm font-medium text-night transition-colors hover:text-neon"
        >
          {t("Book {name}", { name: station.name })}
          <ArrowIcon className="group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}
