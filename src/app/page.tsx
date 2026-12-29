import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CLINIC_INFO, CLINIC_STANDARDS } from "@/data/clinic";
import { SERVICES } from "@/data/services";
import {
  GOOGLE_REVIEW_SUMMARY,
  REVIEW_PLACEHOLDER_SLOTS,
} from "@/data/reviews";
import { GENERAL_FAQS } from "@/data/faqs";
import {
  GoogleGIcon,
  ServiceIcon,
  WhatsAppIcon,
} from "@/components/BrandIcons";
import BookingForm from "@/components/BookingForm";
import FaqAccordion from "@/components/FaqAccordion";

function StandardIcon({
  icon,
}: {
  icon: (typeof CLINIC_STANDARDS)[number]["icon"];
}) {
  switch (icon) {
    case "calendar":
      return <CalendarDays className="h-5 w-5 text-brand" aria-hidden="true" />;
    case "star":
      return <Star className="h-5 w-5 text-amber-500" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-brand" aria-hidden="true" />;
    case "message":
      return <MessageSquare className="h-5 w-5 text-whatsapp" aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Slim Clinic Notice Strip */}
      <div className="border-b border-brand/15 bg-brand-light px-4 py-2 text-center text-xs font-medium text-brand-dark sm:text-[13px]">
        <p className="mx-auto max-w-6xl leading-snug">
          Open all 7 days <span className="mx-1.5 text-brand/40">•</span> Morning
          &amp; Evening slots <span className="mx-1.5 text-brand/40">•</span>{" "}
          Jagatpura, Jaipur
        </p>
      </div>

      {/* Minimalist Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface via-white to-white px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* Prominent 4.9★ Google Trust Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
              <GoogleGIcon className="h-4 w-4 shrink-0" />
              <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                <Star className="h-3.5 w-3.5 fill-amber-400" />
              </div>
              <span className="text-xs font-bold text-ink sm:text-[13px]">
                {CLINIC_INFO.rating}★ on Google ({CLINIC_INFO.reviewCount} Reviews)
              </span>
            </div>

            <h1 className="mt-5 text-[30px] font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl">
              Trusted, calm dental care for Jagatpura families.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-lg">
              Welcome to <strong className="font-semibold text-ink">{CLINIC_INFO.fullName}</strong>{" "}
              ({CLINIC_INFO.hindiName}). From routine cleanings and root canals to
              implants and aligners—book your preferred slot easily on WhatsApp.
            </p>

            {/* Primary WhatsApp CTA + Secondary Call CTA */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-bold tracking-wide text-white shadow-soft transition-colors hover:bg-whatsapp-dark active:scale-[0.99] sm:gap-2.5 sm:px-6 sm:text-[15px]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>BOOK APPOINTMENT (WhatsApp)</span>
              </a>
              <a
                href={`tel:${CLINIC_INFO.phoneNumber}`}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-subtle sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {CLINIC_INFO.timingsShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                SKIT College Rd, Jagatpura
              </span>
            </p>
          </div>

          {/* Right-side Clean Clinic Info Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Clinic Snapshot
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-ink">
                    {CLINIC_INFO.name}
                  </p>
                </div>
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand">
                  {CLINIC_INFO.rating}★
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Clinic Hours</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {CLINIC_INFO.daysOpen}
                      <br />
                      Morning: {CLINIC_INFO.timingsMorning}
                      <br />
                      Evening: {CLINIC_INFO.timingsEvening}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-ink">Location</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-surface p-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                  Clinic Exterior / Interior Photo
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Pending Clinic Approval — high-resolution photography slot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent 8 Services Grid */}
      <section id="services" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Dental Services
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Comprehensive care under one roof
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Select any treatment below to view the step-by-step visit process,
              common questions, and book a pre-filled WhatsApp slot.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon icon={service.icon} className="h-5 w-5" />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                  {service.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-ink group-hover:text-brand">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
                <span className="mt-4 inline-flex min-h-[28px] items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Standards / Why Patients Trust Us */}
      <section className="border-y border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Why Patients Choose Us
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Straightforward, patient-first dental care
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand sm:self-auto"
            >
              Meet Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface">
                  <StandardIcon icon={item.icon} />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Preview */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface px-3 py-1">
                <GoogleGIcon className="h-4 w-4" />
                <span className="text-xs font-semibold text-ink">
                  {GOOGLE_REVIEW_SUMMARY.rating}★ ·{" "}
                  {GOOGLE_REVIEW_SUMMARY.reviewCount} Google Reviews
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Patient Reviews &amp; Results
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                {GOOGLE_REVIEW_SUMMARY.approvalNote}
              </p>
            </div>
            <Link
              href="/results"
              className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand sm:self-auto"
            >
              View Results &amp; Reviews
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {REVIEW_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col rounded-2xl border border-dashed border-slate-300 bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <GoogleGIcon className="h-4 w-4" />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink">
                  {slot.label}
                </p>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-muted">
                  {slot.placeholderNote}
                </p>
                <span className="mt-4 inline-flex w-fit rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-subtle ring-1 ring-slate-200">
                  Pending Clinic Approval
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location, FAQs & Booking Form */}
      <section className="border-t border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Visit the Clinic
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Location &amp; Timings
              </h2>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <div className="text-sm leading-relaxed text-ink-muted">
                    <p className="font-semibold text-ink">
                      {CLINIC_INFO.fullName}
                    </p>
                    <p>{CLINIC_INFO.fullAddress}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <div className="text-sm leading-relaxed text-ink-muted">
                    <p className="font-semibold text-ink">
                      {CLINIC_INFO.daysOpen}
                    </p>
                    <p>
                      {CLINIC_INFO.timingsMorning} &amp;{" "}
                      {CLINIC_INFO.timingsEvening}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-brand/25 bg-brand-light px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-bold text-ink">
                Quick Answers
              </h3>
              <FaqAccordion items={GENERAL_FAQS} idPrefix="home-faq" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  );
}
