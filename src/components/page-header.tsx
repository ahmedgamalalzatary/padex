import type { ReactNode } from "react";
import { Reveal } from "./motion-primitives";
import { Eyebrow, Section } from "./ui";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy pt-32 pb-16 text-canvas lg:pt-40 lg:pb-24">
      <div className="court-grid absolute inset-0 opacity-[0.07]" aria-hidden />
      <div
        className="pointer-events-none absolute -top-24 right-10 size-80 rounded-full bg-turf/20 blur-[120px]"
        aria-hidden
      />
      <Section className="relative">
        <Reveal>
          <Eyebrow className="text-turf-bright">{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-5 display-lg max-w-4xl font-light">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{intro}</p>
          </Reveal>
        )}
        {children}
      </Section>
    </section>
  );
}
