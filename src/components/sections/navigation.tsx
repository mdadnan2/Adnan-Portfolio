"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

function findActiveSection(header: HTMLElement | null) {
  const sections = navLinks
    .map(({ sectionId }) => document.getElementById(sectionId))
    .filter((section): section is HTMLElement => section instanceof HTMLElement);
  if (!sections.length) return null;

  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const activationLine = Math.min(window.innerHeight * 0.35, headerHeight + 72);
  let activeSection = sections[0].id;

  for (const section of sections) {
    const bounds = section.getBoundingClientRect();
    if (bounds.top <= activationLine && bounds.bottom > activationLine) {
      activeSection = section.id;
      break;
    }
    if (bounds.top <= activationLine) activeSection = section.id;
  }

  const atPageBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;
  if (atPageBottom) activeSection = sections[sections.length - 1].id;

  return activeSection;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const openRef = useRef(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const refreshActiveSectionRef = useRef<() => void>(() => {});

  function setMenuOpen(nextOpen: boolean) {
    openRef.current = nextOpen;
    setOpen(nextOpen);
  }

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    let frame = 0;
    let updateScheduled = false;

    const updateActiveSection = () => {
      if (openRef.current || updateScheduled) return;

      updateScheduled = true;
      frame = window.requestAnimationFrame(() => {
        updateScheduled = false;
        if (!openRef.current) setActiveSection(findActiveSection(headerRef.current));
      });
    };
    refreshActiveSectionRef.current = updateActiveSection;

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
      refreshActiveSectionRef.current = () => {};
    };
  }, [pathname]);

  useLayoutEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.left = previousStyles.left;
      body.style.right = previousStyles.right;
      body.style.width = previousStyles.width;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previousScrollBehavior;
      if (!pendingSectionRef.current) {
        window.requestAnimationFrame(() => refreshActiveSectionRef.current());
      }
    };
  }, [open]);

  useEffect(() => {
    if (open || !pendingSectionRef.current || pathname !== "/") return;

    const sectionId = pendingSectionRef.current;
    pendingSectionRef.current = null;
    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById(sectionId);
      if (!section) return;

      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
      const top = window.scrollY + section.getBoundingClientRect().top - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open, pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function closeMenu(restoreFocus = true) {
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus({ preventScroll: true });
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 isolate border-b border-white/10 bg-background">
      <nav aria-label="Primary" className="site-container relative">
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
              onClick={() => {
                const nextOpen = !openRef.current;
                if (nextOpen && pathname === "/") {
                  setActiveSection(findActiveSection(headerRef.current));
                }
                setMenuOpen(nextOpen);
              }}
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
          data-open={open}
          className={`mobile-nav-panel absolute left-0 right-0 top-full z-50 border-white/10 bg-background lg:hidden ${
            open ? "border-t pb-3" : "border-t-0 pb-0"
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
                    onClick={(event) => {
                      if (pathname === "/" && document.getElementById(link.sectionId)) {
                        event.preventDefault();
                        setActiveSection(link.sectionId);
                        pendingSectionRef.current = link.sectionId;
                      }
                      closeMenu(false);
                      menuButtonRef.current?.focus({ preventScroll: true });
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
          </ul>
        </div>
      </nav>
    </header>
  );
}
