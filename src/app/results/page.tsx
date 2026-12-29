import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Star,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  GOOGLE_REVIEW_SUMMARY,
  LONG_TESTIMONIAL_SLOTS,
  RESULT_CASE_SLOTS,
  REVIEW_PLACEHOLDER_SLOTS,
} from "@/data/reviews";
import { GoogleGIcon } from "@/components/BrandIcons";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Results & Reviews | ${CLINIC_INFO.name}`,
  description: `Verified ${CLINIC_INFO.rating}★ Google rating (${CLINIC_INFO.reviewCount} reviews) for ${CLINIC_INFO.name}, Jagatpura, Jaipur.`,
};

export default function ResultsPage() {
  return (
    <div className="w-full">
      {/* Breadcrumbs */}
      <div className="border-b border-slate-200 bg-surface px-4 py-3 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-6xl items-center gap-1.5 text-xs text-ink-muted sm:text-[13px]"
        >
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-medium text-ink">Results &amp; Reviews</span>
        </nav>
      </div>

      {/* Verified Google Summary */}
      <section className="px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-light via-white to-surface p-6 shadow-soft sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-slate-200">
                  <GoogleGIcon className="h-4 w-4" />
                  <span className="text-xs font-semibold text-ink">
                    Verified Google Maps Listing
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {GOOGLE_REVIEW_SUMMARY.rating}★ Rated by Patients
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted sm:text-base">
                  Based on{" "}
                  <strong className="font-semibold text-ink">
                    {GOOGLE_REVIEW_SUMMARY.reviewCount} Google Reviews
                  </strong>{" "}
                  for {CLINIC_INFO.name}, Jagatpura, Jaipur.{" "}
                  {GOOGLE_REVIEW_SUMMARY.approvalNote}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
                  <Star className="h-6 w-6 fill-amber-400" />
                  <Star className="h-6 w-6 fill-amber-400" />
                  <Star className="h-6 w-6 fill-amber-400" />
                  <Star className="h-6 w-6 fill-amber-400" />
                  <Star className="h-6 w-6 fill-amber-400" />
                </div>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark"
                >
                  <span>Read Reviews on Google</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Short Review Cards */}
      <section className="px-4 pb-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            Featured Google Review Slots
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Zero fabricated testimonials—these clean slots are ready for real
            patient quotes approved by the clinic.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {REVIEW_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col rounded-2xl border border-dashed border-slate-300 bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
                    {slot.category}
                  </span>
                  <GoogleGIcon className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-ink">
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

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {LONG_TESTIMONIAL_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="rounded-2xl border border-dashed border-slate-300 bg-white p-6"
              >
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand">
                  {slot.category}
                </span>
                <p className="mt-3 text-base font-bold text-ink">{slot.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {slot.placeholderNote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Case Slots */}
      <section className="border-y border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Case Gallery
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Before &amp; After Slots
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
              No stock or fabricated clinical images are used. Consented
              before/after photos from Ekdant Dental Clinic will be inserted
              here after approval.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESULT_CASE_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white"
              >
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-surface p-4 text-center">
                  <ImageIcon
                    className="h-8 w-8 text-slate-400"
                    aria-hidden="true"
                  />
                  <span className="mt-2 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-subtle ring-1 ring-slate-200">
                    Pending Clinic Approval
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm font-bold text-ink">{slot.title}</h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-ink-muted">
                    {slot.statusNote}
                  </p>
                  <Link
                    href={`/services/${slot.serviceSlug}`}
                    className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-brand hover:underline lg:min-h-[32px]"
                  >
                    {slot.serviceLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
