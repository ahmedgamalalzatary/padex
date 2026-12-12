import { Link } from "@/i18n/client";
import type { ReactNode } from "react";

/* Eyebrow label -------------------------------------------------- */
export function Eyebrow({
  children,
  className = "",
  dot = true,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span className={`eyebrow inline-flex items-center gap-2.5 ${className}`}>
      {dot && (
        <span className="inline-block size-1.5 rounded-full bg-neon" aria-hidden />
      )}
      {children}
    </span>
  );
}

/* Buttons -------------------------------------------------------- */
type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "outline" | "ghost" | "neon";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40";

const variants = {
  solid: "bg-night text-canvas hover:bg-night-deep hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(10,31,68,0.6)]",
  neon: "bg-neon text-white hover:bg-neon-bright hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(44,138,61,0.7)]",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-canvas",
  ghost: "text-ink hover:text-neon",
};

export function Button({
  children,
  href,
  variant = "solid",
  className = "",
  type = "button",
  onClick,
  disabled,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 ${className}`}
      aria-hidden
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Section wrapper ------------------------------------------------ */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[88rem] px-6 sm:px-10 lg:px-16 ${className}`}
    >
      {children}
    </section>
  );
}

/* Pill / tag ----------------------------------------------------- */
export function Pill({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "neon" | "night";
}) {
  const tones = {
    default: "border-ink/15 text-ink-soft",
    neon: "border-neon/30 text-neon bg-neon/5",
    night: "border-night/20 text-night bg-night/5",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
