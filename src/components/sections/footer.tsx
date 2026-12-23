import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 border-b border-white/10 py-5 text-sm text-zinc-400">
          <Link href="/#about" className="transition-colors hover:text-brand-soft">About Mohammad Adnan</Link>
          <Link href="/#work" className="transition-colors hover:text-brand-soft">Developer projects</Link>
          <Link href="/#contact" className="transition-colors hover:text-brand-soft">Contact</Link>
          <a href="https://github.com/mdadnan2" target="_blank" rel="noreferrer" className="transition-colors hover:text-brand-soft">Mohammad Adnan on GitHub</a>
          <a href="https://www.linkedin.com/in/mohammadadnan01/" target="_blank" rel="noreferrer" className="transition-colors hover:text-brand-soft">Mohammad Adnan on LinkedIn</a>
        </nav>
        <div className="flex flex-col gap-2 py-5 text-[13px] text-zinc-500 sm:flex-row sm:items-center sm:justify-end">
          <p>© {new Date().getFullYear()} Mohammad Adnan</p>
        </div>
      </div>
    </footer>
  );
}
