"use client";

import { motion, type Variants } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* The signature motif: a game controller outline that draws itself
   as it scrolls into view. Used as a section divider. */
export function ControllerDivider({ className = "" }: { className?: string }) {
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
  const pop = (delay: number): Variants => ({
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { delay, duration: 0.4 } },
  });

  return (
    <div className={`pointer-events-none mx-auto w-full max-w-sm ${className}`} aria-hidden>
      <motion.svg
        viewBox="0 0 400 220"
        fill="none"
        className="w-full"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-60px" }}
      >
        {/* body */}
        <motion.path
          d="M120 40 H280 C330 40 360 70 372 120 L388 180 C394 206 370 220 350 204 L300 160 H100 L50 204 C30 220 6 206 12 180 L28 120 C40 70 70 40 120 40 Z"
          stroke="var(--neon)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          variants={draw}
          custom={0}
        />
        {/* d-pad */}
        <motion.path
          d="M92 82 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 v-16 h16 Z"
          stroke="var(--ink)"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinejoin="round"
          variants={draw}
          custom={1}
        />
        {/* thumbsticks */}
        <motion.circle cx="160" cy="140" r="16" stroke="var(--ink)" strokeOpacity="0.4" strokeWidth="1.2" variants={draw} custom={2} />
        <motion.circle cx="240" cy="140" r="16" stroke="var(--ink)" strokeOpacity="0.4" strokeWidth="1.2" variants={draw} custom={2} />
        {/* touchpad */}
        <motion.rect x="168" y="58" width="64" height="40" rx="8" stroke="var(--ink)" strokeOpacity="0.3" strokeWidth="1" variants={draw} custom={3} />
        {/* face buttons */}
        <motion.circle cx="300" cy="82" r="7" fill="var(--neon)" variants={pop(0.9)} />
        <motion.circle cx="320" cy="104" r="7" fill="var(--neon-bright)" variants={pop(1)} />
        <motion.circle cx="280" cy="104" r="7" fill="var(--neon-bright)" variants={pop(1.05)} />
        <motion.circle cx="300" cy="126" r="7" fill="var(--neon)" variants={pop(1.1)} />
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
