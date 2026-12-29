"use client";

import { Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/BrandIcons";

export default function FloatingBookingBar() {
  function scrollToBooking() {
    const target = document.getElementById("book");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = target.querySelector<HTMLInputElement>(
        "input[name='fullName']"
      );
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    } else {
      window.location.href = "/#book";
    }
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5 safe-pb sm:bottom-5 sm:right-5"
      role="region"
      aria-label="Quick contact controls"
    >
      <button
        type="button"
        onClick={scrollToBooking}
        aria-label="Book Appointment on WhatsApp"
        title="Book on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-float transition-transform hover:scale-105 hover:bg-whatsapp-dark active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </button>

      <a
        href={`tel:${CLINIC_INFO.phoneNumber}`}
        aria-label="Call Ekdant Dental Clinic"
        title="Call Clinic"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-float transition-transform hover:scale-105 hover:bg-brand-dark active:scale-95"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
