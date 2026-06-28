"use client";

import { motion } from "motion/react";

export function Marquee({
  items,
  className = "",
  duration = 28,
}: {
  items: string[];
  className?: string;
  duration?: number;
}) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <motion.div
        className="flex shrink-0 items-center gap-8 pr-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display whitespace-nowrap text-[clamp(2rem,6vw,5rem)] leading-none tracking-tight">
              {item}
            </span>
            <span className="size-2.5 shrink-0 rounded-full bg-turf" aria-hidden />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
