"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";

const navLinks = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Projects", href: "/#work", sectionId: "work" },
  { label: "Skills", href: "/#capabilities", sectionId: "capabilities" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        navLinks.map(({ sectionId }) => `#${sectionId}`).join(",")
      )
    );
    if (!sections.length) return;

    let frame = 0;
    let updateScheduled = false;

    const updateActiveSection = () => {
      if (updateScheduled) return;

      updateScheduled = true;
      frame = window.requestAnimationFrame(() => {
        updateScheduled = false;
        const activationLine = Math.min(220, window.innerHeight * 0.3);
        let nextActiveSection: string | null = null;

        for (const section of sections) {
          if (section.getBoundingClientRect().top > activationLine) break;
          nextActiveSection = section.id;
        }

        const atPageBottom =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
        if (atPageBottom) nextActiveSection = sections[sections.length - 1].id;

        setActiveSection(nextActiveSection);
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
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background">
      <nav aria-label="Primary" className="site-container">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20 lg:h-[72px]">
          <Link
            href="/"
            className="nav-brand flex min-h-[44px] shrink-0 items-center rounded-sm text-white"
            aria-label="Mohammad Adnan — home"
          >
            Mohammad Adnan
          </Link>

          <div className="desktop-nav-links hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.sectionId;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    if (pathname === "/") setActiveSection(link.sectionId);
                  }}
                  className={`nav-link flex min-h-[44px] items-center px-4 transition-colors ${
                    isActive
                      ? "border-brand text-brand-soft"
                      : "text-zinc-300 hover:text-brand-soft"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            <ThemeSwitcher />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className="grid h-11 w-11 place-items-center rounded-sm text-white transition-colors hover:text-brand-soft focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          ref={menuRef}
          id="mobile-menu"
          aria-hidden={!open}
          inert={!open}
          className={`overflow-hidden border-white/10 transition-[max-height,opacity] duration-200 motion-reduce:transition-none lg:hidden ${
            open ? "max-h-[26rem] border-t pb-3 opacity-100" : "pointer-events-none max-h-0 border-t-0 pb-0 opacity-0"
          }`}
        >
          <ul className="grid grid-cols-1 gap-1 border border-white/10 p-2 pt-2">
            {navLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.sectionId;

              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      if (pathname === "/") setActiveSection(link.sectionId);
                      closeMenu();
                    }}
                    className={`nav-link flex min-h-10 items-center px-3 text-xs transition-colors ${
                      isActive
                        ? "bg-brand/10 text-brand-soft"
                        : "text-zinc-300 hover:text-brand-soft"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/work" onClick={closeMenu} className="nav-link flex min-h-10 items-center px-3 text-xs text-zinc-300 transition-colors hover:text-brand-soft">
                All Work
              </Link>
            </li>
            <li>
              <Link href="/github" onClick={closeMenu} className="nav-link flex min-h-10 items-center px-3 text-xs text-zinc-300 transition-colors hover:text-brand-soft">
                GitHub
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
