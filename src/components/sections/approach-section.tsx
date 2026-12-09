import { Blocks, Gauge, ShieldCheck, Workflow } from "lucide-react";
import { approach } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";

const icons = {
  architecture: Blocks,
  security: ShieldCheck,
  performance: Gauge,
  reliability: Workflow,
} as const;

export function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="section-pad border-t border-white/10 pb-8">
      <div className="site-container">
        <SectionHeading
          id="approach-title"
          title="Engineering approach"
          description="A short set of principles that shape how I design, test, and ship software."
        />

        <div className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {approach.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article
                key={item.title}
                tabIndex={0}
                className="group grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-4 border-t border-white/15 py-5 transition-colors duration-200 hover:border-brand/60 focus-visible:border-brand/60 focus-visible:outline-offset-2 motion-reduce:transition-none"
              >
                <Icon className="mt-1 h-5 w-5 text-brand transition-colors duration-200 group-hover:text-brand-soft group-focus-visible:text-brand-soft motion-reduce:transition-none" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-white transition-colors duration-200 group-hover:text-brand-soft group-focus-visible:text-brand-soft motion-reduce:transition-none">{item.title}</h3>
                  <p className="card-description mt-2 max-w-[65ch] text-sm leading-6 text-zinc-300">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
