import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ExternalLink, Star } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  GOOGLE_REVIEW_SUMMARY,
  RESULT_CASE_ITEMS,
  REVIEW_CARDS,
} from "@/data/reviews";
import { GoogleGIcon } from "@/components/BrandIcons";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Results & Reviews | ${CLINIC_INFO.name}`,
  description: `Verified ${CLINIC_INFO.rating}★ Google rating (${CLINIC_INFO.reviewCount} reviews) and demo before/after gallery.`,
};

export default function ResultsPage() {
  return (
    <div className="w-full">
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

      {/* Google Rating Card (Kept prominent & clean) */}
      <section className="px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-light via-white to-surface p-6 shadow-soft sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-slate-200">
                  <GoogleGIcon className="h-4 w-4" />
                  <span className="text-xs font-semibold text-ink">
                    Google Maps Verified
                  </span>
                </div>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {GOOGLE_REVIEW_SUMMARY.rating}★ Rated ({GOOGLE_REVIEW_SUMMARY.reviewCount} Reviews)
                </h1>
                <p className="mt-1.5 max-w-xl text-sm text-ink-muted">
                  {GOOGLE_REVIEW_SUMMARY.demoNote}
                </p>
              </div>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark"
              >
                Read on Google
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Patient Review Cards with Profile Avatars */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {REVIEW_CARDS.map((card) => (
              <div
                key={card.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  {card.avatar ? (
                    <img
                      src={card.avatar}
                      alt={card.authorLabel}
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-slate-200"
                    />
                  ) : (
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${card.avatarBg}`}
                    >
                      {card.initial}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-ink">
                      {card.authorLabel}
                    </p>
                    <p className="text-xs text-ink-subtle">{card.tag}</p>
                  </div>
                  <GoogleGIcon className="h-4 w-4 shrink-0" />
                </div>

                <div
                  className="mt-3 flex items-center gap-0.5 text-amber-500"
                  aria-hidden="true"
                >
                  <Star className="h-4 w-4 fill-amber-400" />
                  <Star className="h-4 w-4 fill-amber-400" />
                  <Star className="h-4 w-4 fill-amber-400" />
                  <Star className="h-4 w-4 fill-amber-400" />
                  <Star className="h-4 w-4 fill-amber-400" />
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {card.sampleQuote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Shots Gallery */}
      <section className="border-y border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Smile Transformations
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Sample before &amp; after comparisons showing how consented clinic
              photos will be displayed.
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {RESULT_CASE_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.serviceSlug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-brand/40 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                  <img
                    src={item.image}
                    alt={`${item.title} ${item.caption}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    {item.caption}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4">
                  <h3 className="text-base font-bold text-ink group-hover:text-brand">
                    {item.title}
                  </h3>
                  <span className="text-xs font-semibold text-brand">
                    View Service →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lower Booking Form */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-2xl">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
