import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { DOCTORS } from "@/data/team";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Meet Our Doctors | ${CLINIC_INFO.name}`,
  description: `Dental practitioners at ${CLINIC_INFO.fullName}, Jagatpura, Jaipur.`,
};

export default function TeamPage() {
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
          <span className="font-medium text-ink">Meet Our Doctors</span>
        </nav>
      </div>

      {/* Full-Width Doctor Cards */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Our Clinical Team
            </p>
            <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Meet Our Doctors
            </h1>
            <p className="mt-2 text-sm text-ink-muted sm:text-[15px]">
              Names &amp; qualifications verified from the {CLINIC_INFO.name}{" "}
              storefront. Demo portraits and editable bio rows are marked for
              clinic confirmation.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {DOCTORS.map((doctor) => (
              <article
                key={doctor.id}
                className="group w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-shadow duration-300 hover:shadow-float md:flex"
              >
                {/* Portrait Left (~32%) with Subtle Hover Focus Zoom */}
                <div className="p-4 pb-0 md:w-[32%] md:shrink-0 md:p-5">
                  <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl bg-surface md:h-full md:aspect-auto md:min-h-[300px]">
                    <img
                      src={doctor.photo}
                      alt={`${doctor.name} demo portrait`}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      {doctor.photoStatus}
                    </span>
                  </div>
                </div>

                {/* Comprehensive Structured Bio Right (~68%) */}
                <div className="flex flex-1 flex-col justify-center p-5 sm:p-7 md:p-8">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-[11px] font-semibold text-brand">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {doctor.sourceNote}
                  </div>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
                    {doctor.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-brand sm:text-[15px]">
                    {doctor.degrees}
                  </p>
                  <p className="text-xs font-medium text-ink-subtle sm:text-sm">
                    {doctor.role}
                  </p>

                  <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-100 bg-surface p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-dark">
                        <GraduationCap className="h-4 w-4 text-brand" aria-hidden="true" />
                        Education &amp; Alma Mater
                      </dt>
                      <dd className="mt-1 text-sm text-ink-muted">
                        {doctor.education}
                      </dd>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-surface p-3.5">
                      <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-dark">
                        <Briefcase className="h-4 w-4 text-brand" aria-hidden="true" />
                        Years of Experience
                      </dt>
                      <dd className="mt-1 text-sm text-ink-muted">
                        {doctor.experience}
                      </dd>
                    </div>
                  </dl>

                  {/* Clinical Highlights */}
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                      Clinical Highlights &amp; Treatments
                    </p>
                    <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                      {doctor.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink-muted"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Optional Public Service / Medical Officer Record */}
                  {doctor.publicServiceRecord && (
                    <div className="mt-4 flex items-start gap-2 rounded-xl border border-dashed border-slate-300 bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-ink">
                          Public Service / Medical Officer Record:
                        </strong>{" "}
                        {doctor.publicServiceRecord}
                      </span>
                    </div>
                  )}

                  <div className="mt-5">
                    <a
                      href="#book"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark"
                    >
                      Book Consultation
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-2xl">
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
