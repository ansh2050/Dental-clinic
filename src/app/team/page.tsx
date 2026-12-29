import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, UserRound } from "lucide-react";
import { CLINIC_INFO, CLINIC_STANDARDS, TEAM_MEMBERS } from "@/data/clinic";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Meet Our Team | ${CLINIC_INFO.name}`,
  description: `Dental practitioners at ${CLINIC_INFO.fullName}, Jagatpura, Jaipur. Profile photos and full bios pending clinic approval.`,
};

export default function TeamPage() {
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
          <span className="font-medium text-ink">Meet Our Team</span>
        </nav>
      </div>

      {/* Header */}
      <section className="px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Our Doctors
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Meet Our Team
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
              Names and qualifications below are verified directly from the{" "}
              {CLINIC_INFO.fullName} storefront in Jagatpura. High-resolution
              doctor portraits, registration numbers, and detailed bios are
              marked <strong>Pending Clinic Approval</strong> for this demo.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft sm:flex-row"
              >
                {/* Placeholder Portrait */}
                <div className="flex min-h-[220px] flex-col items-center justify-center border-b border-dashed border-slate-300 bg-surface p-6 text-center sm:w-48 sm:shrink-0 sm:border-b-0 sm:border-r">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-slate-200">
                    <UserRound className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <span className="mt-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-subtle ring-1 ring-slate-200">
                    {member.photoStatus}
                  </span>
                  <p className="mt-1.5 text-[11px] text-ink-subtle">
                    Doctor portrait slot
                  </p>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {member.sourceNote}
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-ink">
                    {member.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-brand">
                    {member.qualification} — {member.role}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {member.bioPlaceholder}
                  </p>
                  <a
                    href="#book"
                    className="mt-5 inline-flex min-h-[44px] w-fit items-center justify-center rounded-xl border border-brand/25 bg-brand-light px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    Book a Consultation
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standards + Booking */}
      <section className="border-t border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Our Care Approach
            </h2>
            <div className="mt-5 space-y-3">
              {CLINIC_STANDARDS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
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
