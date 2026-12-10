export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="site-container">
        <div className="flex flex-col gap-2 py-7 text-[13px] text-zinc-500 sm:flex-row sm:items-center sm:justify-end">
          <p>© {new Date().getFullYear()} Mohammad Adnan</p>
        </div>
      </div>
    </footer>
  );
}
