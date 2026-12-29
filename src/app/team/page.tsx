import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CLINIC_INFO, TEAM_MEMBERS } from "@/data/clinic";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: `Team | ${CLINIC_INFO.name}`,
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
          <span className="font-medium text-ink">Team</span>
        </nav>
      </div>

      <section className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Meet Our Doctors
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Names &amp; degrees from the {CLINIC_INFO.name} storefront. Portraits
            shown are demo previews until real clinic headshots are added.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft sm:flex"
              >
                <div className="aspect-square w-full overflow-hidden bg-surface sm:w-52 sm:shrink-0">
                  <img
                    src={member.photo}
                    alt={`${member.name} demo portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <span className="w-fit rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                    {member.photoStatus}
                  </span>
                  <h2 className="mt-2.5 text-xl font-bold text-ink">
                    {member.name}
                  </h2>
                  <p className="text-sm font-semibold text-brand">
                    {member.qualification} · {member.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {member.bioPlaceholder}
                  </p>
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
