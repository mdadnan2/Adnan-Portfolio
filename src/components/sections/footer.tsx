import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-zinc-400">© 2026 Mohammad Adnan</p>
        <ul className="flex items-center gap-1">
          <li>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Mohammad Adnan"
              className="grid h-11 w-11 place-items-center rounded-md text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
