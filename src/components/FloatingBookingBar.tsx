"use client";

import { Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

export default function FloatingBookingBar() {
  function scrollToBooking() {
    const target = document.getElementById("book");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = target.querySelector<HTMLInputElement>("input[name='fullName']");
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    } else {
      window.location.href = "/#book";
    }
  }

  return (
    <>
      {/* Mobile Persistent Bottom Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 shadow-[0_-4px_20px_-6px_rgba(15,41,82,0.12)] backdrop-blur-md safe-pb lg:hidden"
        role="region"
        aria-label="Quick booking controls"
      >
        <div className="mx-auto flex max-w-lg items-center gap-2.5">
          <button
            type="button"
            onClick={scrollToBooking}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-whatsapp px-3 text-[13px] font-bold tracking-wide text-white shadow-soft transition-colors hover:bg-whatsapp-dark active:scale-[0.99] sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5" />
            <span>BOOK APPOINTMENT</span>
          </button>
          <a
            href={`tel:${CLINIC_INFO.phoneNumber}`}
            aria-label="Call Ekdant Dental Clinic"
            className="flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-brand/25 bg-brand-light px-3.5 text-[13px] font-semibold text-brand transition-colors hover:bg-brand hover:text-white sm:px-4 sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>Call Now</span>
          </a>
        </div>
      </div>

      {/* Desktop Persistent Floating Right-Edge Card */}
      <aside
        className="fixed bottom-6 right-6 z-30 hidden w-[236px] rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-float backdrop-blur-md lg:block"
        aria-label="Quick appointment booking"
      >
        <p className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
          Open Mon–Sun · 4.9★ Google
        </p>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={scrollToBooking}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-bold tracking-wide text-white shadow-soft transition-colors hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>BOOK APPOINTMENT</span>
          </button>
          <a
            href={`tel:${CLINIC_INFO.phoneNumber}`}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 text-sm font-semibold text-brand-dark transition-colors hover:border-brand/30 hover:bg-brand-light hover:text-brand"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>Call Clinic</span>
          </a>
        </div>
      </aside>
    </>
  );
}
