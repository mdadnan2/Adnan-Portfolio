"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#capabilities" },
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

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
      <nav aria-label="Primary" className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-h-[44px] shrink-0 items-center rounded-sm text-base font-semibold tracking-tight text-white"
            aria-label="Mohammad Adnan — home"
          >
            Mohammad Adnan
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex min-h-[44px] items-center px-3 text-sm font-medium text-zinc-300 transition-colors hover:text-brand-soft"
              >
                {link.label}
              </Link>
            ))}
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
              className="grid h-11 w-11 place-items-center rounded-sm border border-white/15 text-white transition-colors hover:bg-white/5 focus-visible:outline-offset-2 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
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
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1 pt-3 sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-[48px] items-center px-3 text-sm font-medium text-zinc-200 transition-colors hover:text-brand-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/work" onClick={closeMenu} className="flex min-h-[48px] items-center px-3 text-sm font-medium text-zinc-200 transition-colors hover:text-brand-soft">
                All Work
              </Link>
            </li>
            <li>
              <Link href="/github" onClick={closeMenu} className="flex min-h-[48px] items-center px-3 text-sm font-medium text-zinc-200 transition-colors hover:text-brand-soft">
                GitHub
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
