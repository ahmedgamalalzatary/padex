import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/motion-primitives";
import { Section, Eyebrow, Button, ArrowIcon } from "@/components/ui";
import { CourtLineDivider } from "@/components/court-lines";
import { COURTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Courts",
  description:
    "Two glass-walled padel courts and a floodlit five-a-side football field at PadeX Club, El Sheikh Zayed.",
};

export default function CourtsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The courts"
        title={
          <>
            Three surfaces. <span className="italic text-turf-bright">One obsession.</span>
          </>
        }
        intro="Every court at PadeX is built to tournament spec and lit for the night. Pick your game — we'll have it ready."
      />

      {/* Alternating editorial showcase */}
      <Section className="py-20 lg:py-28">
        <div className="space-y-24 lg:space-y-36">
          {COURTS.map((court, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={court.id}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal className={reversed ? "lg:order-2" : ""}>
                  <div className="group relative overflow-hidden rounded-3xl">
                    <Image
                      src={court.image}
                      alt={court.name}
                      width={1200}
                      height={900}
                      className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium uppercase tracking-wider text-navy backdrop-blur">
                      {court.sport}
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.1} className={reversed ? "lg:order-1" : ""}>
                  <div>
                    <Eyebrow>{court.tagline}</Eyebrow>
                    <h2 className="font-display mt-4 display-md">{court.name}</h2>
                    <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
                      {court.description}
                    </p>

                    <dl className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-8">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          Surface
                        </dt>
                        <dd className="font-display mt-1 text-lg">{court.surface}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          Capacity
                        </dt>
                        <dd className="font-display mt-1 text-lg">{court.capacity}</dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          Session
                        </dt>
                        <dd className="font-display mt-1 text-lg">
                          {court.slotMinutes} min
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-ink-soft/70">
                          Lighting
                        </dt>
                        <dd className="font-display mt-1 text-lg">Stadium LED</dd>
                      </div>
                    </dl>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {court.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-soft"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8">
                      <Button href={`/book?court=${court.id}`} variant="solid">
                        Book {court.name} <ArrowIcon />
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>

        <CourtLineDivider className="mt-28" />
      </Section>
    </>
  );
}
