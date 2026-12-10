"use client";

import { useEffect, useState } from "react";

type TableOfContentsItem = {
  id: string;
  label: string;
};

type ProjectTableOfContentsProps = {
  items: TableOfContentsItem[];
};

export function ProjectTableOfContents({ items }: ProjectTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (!sections.length) return;

    let frame = 0;
    let updateScheduled = false;

    const updateActiveSection = () => {
      if (updateScheduled) return;

      updateScheduled = true;
      frame = window.requestAnimationFrame(() => {
        updateScheduled = false;
        const activationLine = Math.min(220, window.innerHeight * 0.3);
        let nextActiveId: string | null = null;

        for (const section of sections) {
          if (section.getBoundingClientRect().top > activationLine) break;
          nextActiveId = section.id;
        }

        const atPageBottom =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;

        if (atPageBottom) nextActiveId = sections[sections.length - 1].id;
        setActiveId(nextActiveId);
      });
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav
      aria-label="Case study sections"
      className="rounded-xl border border-white/10 bg-ink-card/60 p-5"
    >
      <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-zinc-400">
        On this page
      </p>
      <ul className="mt-3 space-y-1">
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`flex min-h-[44px] items-center rounded-md px-2 text-sm transition-colors ${
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
