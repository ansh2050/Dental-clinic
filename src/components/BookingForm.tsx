"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, Phone, ShieldCheck } from "lucide-react";
import {
  CLINIC_INFO,
  DAY_OPTIONS,
  TIME_SLOTS,
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
} from "@/data/clinic";
import { SERVICES } from "@/data/services";
import { WhatsAppIcon } from "@/components/BrandIcons";

interface BookingFormProps {
  defaultService?: string;
  heading?: string;
  subheading?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  consent?: string;
}

export default function BookingForm({
  defaultService,
  heading = "Book an Appointment",
  subheading = "Send a quick WhatsApp request. No accounts, no address, and no medical history needed.",
}: BookingFormProps) {
  const initialService =
    defaultService && SERVICES.some((s) => s.title === defaultService)
      ? defaultService
      : SERVICES[0].title;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [preferredDay, setPreferredDay] = useState<string>(DAY_OPTIONS[0]);
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[0]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService && SERVICES.some((s) => s.title === defaultService)) {
      setService(defaultService);
    }
  }, [defaultService]);

  const preferredSlotCombined = `${preferredDay}, ${preferredTime}`;

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!consent) {
      next.consent = "Please tick the consent box to continue.";
    }
    return next;
  }

  function getMessage() {
    return buildWhatsAppBookingMessage({
      fullName: fullName.trim() || "Patient",
      phone: phone.trim() || "Not provided",
      service,
      preferredSlot: preferredSlotCombined,
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildWhatsAppBookingMessage({
      fullName,
      phone,
      service,
      preferredSlot: preferredSlotCombined,
    });
    const url = buildWhatsAppUrl(message);
    setSubmittedPreview(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleCopyMessage() {
    const message = submittedPreview ?? getMessage();
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2600);
  }

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className="scroll-mb-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft sm:p-8"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp Appointment Request
        </span>
        <h2
          id="booking-heading"
          className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-[28px]"
        >
          {heading}
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">
          {subheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* 1. Full Name */}
          <div>
            <label
              htmlFor="booking-full-name"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="booking-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Rahul Sharma"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "error-full-name" : undefined}
              className={`min-h-[48px] w-full rounded-xl border bg-white px-3.5 text-base text-ink placeholder:text-slate-400 transition-colors focus:border-brand focus:outline-none sm:text-[15px] ${
                errors.fullName ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.fullName && (
              <p id="error-full-name" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* 2. Phone Number */}
          <div>
            <label
              htmlFor="booking-phone"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone" : undefined}
              className={`min-h-[48px] w-full rounded-xl border bg-white px-3.5 text-base text-ink placeholder:text-slate-400 transition-colors focus:border-brand focus:outline-none sm:text-[15px] ${
                errors.phone ? "border-red-500" : "border-slate-300"
              }`}
            />
            {errors.phone && (
              <p id="error-phone" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* 3. Service Needed */}
        <div>
          <label
            htmlFor="booking-service"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Service Needed
          </label>
          <select
            id="booking-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-ink transition-colors focus:border-brand focus:outline-none sm:text-[15px]"
          >
            {SERVICES.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Preferred Day/Time Slot */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-day"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Preferred Day
            </label>
            <select
              id="booking-day"
              name="preferredDay"
              value={preferredDay}
              onChange={(e) => setPreferredDay(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-ink transition-colors focus:border-brand focus:outline-none sm:text-[15px]"
            >
              {DAY_OPTIONS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-time"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Preferred Time Slot
            </label>
            <select
              id="booking-time"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-ink transition-colors focus:border-brand focus:outline-none sm:text-[15px]"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 5. Consent Checkbox */}
        <div className="pt-1">
          <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-surface p-3.5 text-sm leading-snug text-ink-muted">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
              }}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-brand accent-brand"
            />
            <span>
              I agree to share these details via WhatsApp so the clinic can confirm
              my appointment slot. <span className="text-red-600">*</span>
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.consent}
            </p>
          )}
        </div>

        {/* Primary WhatsApp CTA */}
        <button
          type="submit"
          className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 text-[15px] font-bold tracking-wide text-white shadow-soft transition-colors hover:bg-whatsapp-dark active:scale-[0.99]"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>Book via WhatsApp</span>
        </button>

        {/* Fallback Controls */}
        <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopyMessage}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                <span>Booking Message Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <span>Copy Booking Message</span>
              </>
            )}
          </button>

          <a
            href={`tel:${CLINIC_INFO.phoneNumber}`}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand-light px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Clinic</span>
          </a>
        </div>

        {submittedPreview && (
          <div className="rounded-xl border border-emerald-200 bg-whatsapp-light p-3.5 text-sm text-ink">
            <p className="font-semibold text-whatsapp-dark">
              WhatsApp message prepared
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              If WhatsApp did not open automatically, tap &ldquo;Copy Booking Message&rdquo;
              or &ldquo;Call Clinic&rdquo; above.
            </p>
          </div>
        )}

        <p className="text-center text-xs text-ink-subtle">
          Demo mode: links point to placeholder test number{" "}
          <span className="font-mono font-medium">{CLINIC_INFO.whatsappNumber}</span>.
        </p>
      </form>
    </section>
  );
}
