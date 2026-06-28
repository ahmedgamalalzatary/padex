"use client";

import { motion, type Variants } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* The signature motif: a padel court outline that draws itself
   as it scrolls into view. Used as a section divider. */
export function CourtLineDivider({ className = "" }: { className?: string }) {
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.6, ease: EASE, delay: i * 0.12 },
        opacity: { duration: 0.3, delay: i * 0.12 },
      },
    }),
  };

  return (
    <div className={`pointer-events-none mx-auto w-full max-w-md ${className}`} aria-hidden>
      <motion.svg
        viewBox="0 0 400 200"
        fill="none"
        className="w-full"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-60px" }}
      >
        {/* outer court */}
        <motion.rect
          x="20"
          y="20"
          width="360"
          height="160"
          rx="2"
          stroke="var(--turf)"
          strokeWidth="1.5"
          variants={draw}
          custom={0}
        />
        {/* net line */}
        <motion.line
          x1="200"
          y1="20"
          x2="200"
          y2="180"
          stroke="var(--turf)"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          variants={draw}
          custom={1}
        />
        {/* service lines */}
        <motion.line
          x1="110"
          y1="20"
          x2="110"
          y2="180"
          stroke="var(--ink)"
          strokeOpacity="0.35"
          strokeWidth="1"
          variants={draw}
          custom={2}
        />
        <motion.line
          x1="290"
          y1="20"
          x2="290"
          y2="180"
          stroke="var(--ink)"
          strokeOpacity="0.35"
          strokeWidth="1"
          variants={draw}
          custom={2}
        />
        <motion.line
          x1="110"
          y1="100"
          x2="290"
          y2="100"
          stroke="var(--ink)"
          strokeOpacity="0.35"
          strokeWidth="1"
          variants={draw}
          custom={3}
        />
        {/* centre dot */}
        <motion.circle
          cx="200"
          cy="100"
          r="3"
          fill="var(--turf)"
          variants={{
            hidden: { scale: 0 },
            show: { scale: 1, transition: { delay: 0.9, duration: 0.4 } },
          }}
        />
      </motion.svg>
    </div>
  );
}

/* A lighter horizontal ruled line with a centred badge */
export function LabeledRule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-5">
      <span className="hairline flex-1" />
      <span className="eyebrow text-ink-soft whitespace-nowrap">{label}</span>
      <span className="hairline flex-1" />
    </div>
  );
}
