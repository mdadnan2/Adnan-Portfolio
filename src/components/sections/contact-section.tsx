"use client";

import { ArrowUpRight, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { personalInfo } from "@/data/portfolio";
import { ResponsiveEmailLink } from "@/components/responsive-email-link";

export function ContactSection() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const closeDialog = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    setVisible(false);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      closingRef.current = false;
    }, 180);
  }, []);

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open, closeDialog]);

  useEffect(() => {
    if (!open || closing) return;
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, [open, closing]);

  function showDialog() {
    closingRef.current = false;
    setClosing(false);
    setVisible(false);
    setOpen(true);
  }

  const whatsappNumber = personalInfo.phone.replace(/\D/g, "");

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-white/10 py-12 sm:py-14 lg:py-16">
      <div className="site-container grid gap-y-6 md:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)] md:items-center md:gap-x-12 lg:gap-x-16">
        <h2 id="contact-title" className="heading-lg text-balance md:col-span-2">
          Have a thoughtful problem to solve?
        </h2>
        <p className="max-w-[60ch] text-base leading-7 text-zinc-300">
          I&apos;m open to full-time and contract opportunities. Email is the best way to discuss a role, project, or collaboration.
        </p>
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={showDialog}
          className="group inline-flex min-h-[64px] w-full items-center justify-between gap-8 border-b border-white/25 pb-5 text-base font-semibold text-white transition-colors hover:border-brand hover:text-brand-soft"
        >
          <span>Start a conversation</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-background/75 p-4 transition-opacity duration-200 motion-reduce:transition-none sm:p-6 ${visible ? "opacity-100" : "opacity-0"}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            className={`relative my-auto w-full max-w-xl rounded-md border border-white/15 bg-surface p-5 text-white shadow-2xl transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:p-8 ${visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-[0.98] opacity-0"}`}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeDialog}
              aria-label="Close contact information"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Get in touch</p>
            <h2 id="contact-dialog-title" className="mt-2 pr-12 font-display text-3xl font-normal leading-tight tracking-[-0.025em] sm:text-4xl">
              Start a conversation
            </h2>

            <div className="mt-6 border-b border-white/15 pb-5 sm:mt-7 sm:pb-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Email</p>
              <ResponsiveEmailLink
                email={personalInfo.email}
                desktopHref={`https://mail.google.com/mail/u/0/?fs=1&to=${encodeURIComponent(personalInfo.email)}&tf=cm`}
                className="group mt-2 inline-flex min-h-12 w-full min-w-0 items-center justify-between gap-4 font-display text-[clamp(1.15rem,4vw,1.65rem)] leading-tight tracking-[-0.02em] text-white transition-colors hover:text-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">{personalInfo.email}</span>
                <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </ResponsiveEmailLink>
            </div>

            <dl className="divide-y divide-white/10">
              <div className="flex min-h-14 items-center gap-3 py-3">
                <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm text-zinc-300">
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-soft" aria-hidden="true" />
                  <span>WhatsApp</span>
                </dt>
                <dd className="min-w-0 text-right text-sm font-medium">
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="break-words text-white transition-colors hover:text-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">{personalInfo.phone}</a>
                </dd>
              </div>
              <div className="flex min-h-14 items-center gap-3 py-3">
                <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm text-zinc-300">
                  <Phone className="h-4 w-4 shrink-0 text-brand-soft" aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd className="min-w-0 text-right text-sm font-medium">
                  <a href={`tel:${whatsappNumber}`} className="break-words text-white transition-colors hover:text-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">{personalInfo.phone}</a>
                </dd>
              </div>
              <div className="flex min-h-14 items-center gap-3 py-3">
                <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-soft" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="min-w-0 break-words text-right text-sm font-medium">{personalInfo.location}</dd>
              </div>
              <div className="flex min-h-14 items-center gap-3 py-3">
                <dt className="flex min-w-0 flex-1 items-center gap-3 text-sm text-zinc-300">
                  <span className="ml-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Availability</span>
                </dt>
                <dd className="min-w-0 text-right text-sm font-semibold">Available for new opportunities.</dd>
              </div>
            </dl>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
