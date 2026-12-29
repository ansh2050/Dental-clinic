import Link from "next/link";
import { ArrowRight, Clock, ExternalLink, MapPin, Star } from "lucide-react";
import {
  CAROUSEL_SLIDES,
  CLINIC_INFO,
  FOUNDER_SPOTLIGHT,
  IMPACT_STATS,
} from "@/data/clinic";
import { FEATURED_HOME_SERVICES, SERVICES } from "@/data/services";
import { GOOGLE_REVIEW_SUMMARY, REVIEW_CARDS } from "@/data/reviews";
import { GENERAL_FAQS } from "@/data/faqs";
import { GoogleGIcon } from "@/components/BrandIcons";
import AnimatedCounters from "@/components/AnimatedCounters";
import BookingForm from "@/components/BookingForm";
import ClinicCarousel from "@/components/ClinicCarousel";
import ClinicGallery from "@/components/ClinicGallery";
import ClinicMap from "@/components/ClinicMap";
import FaqAccordion from "@/components/FaqAccordion";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* HERO: Greet immediately with Booking Form + Real Clinic Carousel */}
      <section className="bg-gradient-to-b from-surface via-white to-white px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BookingForm
              heading="Book an Appointment"
              subheading="4.9★ on Google (455+ reviews) · Open Mon–Sun"
            />
          </div>

          <div className="lg:col-span-7">
            <ClinicCarousel slides={CAROUSEL_SLIDES} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {CLINIC_INFO.fullName}
                </h1>
                <p className="text-sm text-ink-muted">
                  SKIT College Rd, Jagatpura, Jaipur · {CLINIC_INFO.timingsShort}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
                <GoogleGIcon className="h-4 w-4" />
                <span className="text-xs font-bold text-ink">
                  {CLINIC_INFO.rating}★ ({CLINIC_INFO.reviewCount})
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED "NUMBERS THAT MATTER" (5 balanced stats) */}
      <AnimatedCounters stats={IMPACT_STATS} />

      {/* SERVICES GRID (Featured 8 cards + direct pills to all 15) */}
      <section id="services" className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Our Services
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              15 dental treatments available — tap any card to view the patient
              roadmap &amp; book.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_HOME_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-soft"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-ink group-hover:text-brand">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* All 15 Services Quick Links */}
          <div className="mt-6 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="inline-flex min-h-[38px] items-center rounded-full border border-slate-200 bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand sm:text-[13px]"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER SPOTLIGHT (Vision & Mission) */}
      <section className="border-t border-slate-200 bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-soft md:grid md:grid-cols-12">
            <div className="relative aspect-square w-full overflow-hidden bg-white md:col-span-4 md:aspect-auto">
              <img
                src={FOUNDER_SPOTLIGHT.photo}
                alt={`${FOUNDER_SPOTLIGHT.name} demo portrait`}
                className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                {FOUNDER_SPOTLIGHT.photoNote}
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                {FOUNDER_SPOTLIGHT.heading}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {FOUNDER_SPOTLIGHT.name}
              </h2>
              <p className="text-sm font-semibold text-brand-dark">
                {FOUNDER_SPOTLIGHT.qualification}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">
                    Vision
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {FOUNDER_SPOTLIGHT.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">
                    Mission
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {FOUNDER_SPOTLIGHT.mission}
                  </p>
                </div>
              </div>

              <Link
                href="/team"
                className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:text-brand"
              >
                Meet Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Card Preview */}
      <section className="border-t border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200">
                <GoogleGIcon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-ink">
                  {GOOGLE_REVIEW_SUMMARY.rating}★ Google Reviews
                </h2>
                <p className="text-sm text-ink-muted">
                  {GOOGLE_REVIEW_SUMMARY.reviewCount} verified reviews on Google
                  Maps
                </p>
              </div>
            </div>
            <Link
              href="/results"
              className="inline-flex min-h-[44px] w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:text-brand"
            >
              Results &amp; Reviews
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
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
                      className="h-11 w-11 rounded-full object-cover ring-1 ring-slate-200"
                    />
                  ) : (
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${card.avatarBg}`}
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
          <p className="mt-4 text-xs text-ink-subtle">
            {GOOGLE_REVIEW_SUMMARY.demoNote}
          </p>
        </div>
      </section>

      {/* 3-SECTION CLINIC PHOTO GALLERY (Right above Visit the Clinic) */}
      <ClinicGallery />

      {/* VISIT THE CLINIC — Interactive Google Maps Embed + Address & Timings */}
      <section className="border-t border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Visit the Clinic
          </h2>
          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ClinicMap />
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <p className="flex items-start gap-3 text-sm text-ink-muted">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span>
                    <strong className="block text-base font-bold text-ink">
                      {CLINIC_INFO.fullName}
                    </strong>
                    {CLINIC_INFO.fullAddress}
                  </span>
                </p>
                <p className="flex items-start gap-3 text-sm text-ink-muted">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  <span>
                    <strong className="block font-semibold text-ink">
                      {CLINIC_INFO.daysOpen}
                    </strong>
                    Morning: {CLINIC_INFO.timingsMorning}
                    <br />
                    Evening: {CLINIC_INFO.timingsEvening}
                  </span>
                </p>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark"
                >
                  Open in Google Maps / Get Directions
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-bold text-ink">
                  Quick Questions
                </h3>
                <FaqAccordion items={GENERAL_FAQS} idPrefix="home-faq" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
