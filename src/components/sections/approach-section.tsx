import { Blocks, Gauge, ShieldCheck, Workflow } from "lucide-react";
import { approach } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const icons = {
  architecture: Blocks,
  security: ShieldCheck,
  performance: Gauge,
  reliability: Workflow,
} as const;

export function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="section-pad border-t border-white/[0.06]"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="approach-title"
            eyebrow="Principles"
            title="Engineering Approach"
            description="A short set of principles that shape how I design, test, and ship software."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {approach.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title}>
                <article className="h-full rounded-xl border border-white/10 bg-ink-card/60 p-6">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
