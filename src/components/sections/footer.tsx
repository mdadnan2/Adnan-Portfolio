import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container py-9 sm:py-11">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="font-display text-[26px] text-white">Mohammad Adnan</Link>
            <p className="mt-2 text-[13px] text-zinc-500">Full-Stack Developer · {personalInfo.location}</p>
          </div>

          <ul aria-label="Social links" className="flex flex-wrap gap-2 sm:justify-end">
            <li>
              <a href={`mailto:${personalInfo.email}`} aria-label="Email Mohammad Adnan" className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Mail className="h-4 w-4" aria-hidden="true" /> Email
              </a>
            </li>
            <li>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={personalInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-sm px-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-brand-soft">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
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
