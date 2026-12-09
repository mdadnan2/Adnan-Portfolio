import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navigation } from "@/components/sections/navigation";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main" className="site-container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-sans text-sm uppercase tracking-[0.24em] text-brand-soft">
          404
        </p>
        <h1 className="heading-lg mt-4">This page doesn&apos;t exist.</h1>
        <p className="body-muted mt-4 max-w-md">
          The link may be broken or the page may have moved. Head back home or
          browse the selected projects.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link href="/#work" className="btn-secondary">
            View Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
