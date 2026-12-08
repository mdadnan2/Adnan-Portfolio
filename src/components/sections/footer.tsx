import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#capabilities" },
  { label: "Projects", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "All work", href: "/work" },
  { label: "GitHub", href: "/github" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container py-9 sm:py-11">
        <div className="grid gap-9 md:grid-cols-[1fr_1.2fr_1fr] md:gap-8">
          <div>
            <Link href="/" className="font-display text-2xl text-white">Mohammad Adnan</Link>
            <p className="mt-2 text-sm text-zinc-500">Full-Stack Developer · {personalInfo.location}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-4">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="flex min-h-9 items-center text-sm text-zinc-400 transition-colors hover:text-brand-soft">
                {link.label}
              </Link>
            ))}
          </nav>

          <ul aria-label="Social links" className="flex flex-wrap gap-2 md:justify-end">
            <li>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={personalInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" className="grid h-11 w-11 place-items-center rounded-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${personalInfo.email}`} aria-label="Email Mohammad Adnan" className="grid h-11 w-11 place-items-center rounded-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mohammad Adnan</p>
          <p>Designed around the work.</p>
        </div>
      </div>
    </footer>
  );
}
