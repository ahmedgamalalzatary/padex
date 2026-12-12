"use client";

import { motion } from "motion/react";
import { useI18n } from "@/i18n/client";

export const STEPS = ["Station", "Date", "Time", "Details", "Payment"] as const;

export function Stepper({ current }: { current: number }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`grid size-7 place-items-center rounded-full text-xs font-medium transition-colors ${
                  done
                    ? "bg-neon text-white"
                    : active
                      ? "bg-night text-canvas"
                      : "bg-canvas-2 text-ink-soft"
                }`}
              >
                {done ? (
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
                    <path
                      d="M3.5 8.5l3 3 6-6.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`hidden text-sm font-medium sm:inline ${
                  active ? "text-ink" : "text-ink-soft"
                }`}
              >
                {t(label)}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="relative h-px flex-1 bg-line">
                <motion.div
                  className="absolute inset-y-0 start-0 bg-neon"
                  initial={false}
                  animate={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
