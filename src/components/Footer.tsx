import Link from "next/link";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { SERVICES } from "@/data/services";
import { EkdantLogoMark } from "@/components/BrandIcons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-dark text-slate-200">
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-12 sm:px-6 lg:pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Clinic Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-3 text-white"
            >
              <EkdantLogoMark className="h-10 w-10 shrink-0" />
              <div>
                <p className="text-base font-bold tracking-tight">
                  {CLINIC_INFO.fullName}
                </p>
                <p className="text-xs text-slate-300">{CLINIC_INFO.hindiName}</p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {CLINIC_INFO.tagline} Rated {CLINIC_INFO.rating}★ with{" "}
              {CLINIC_INFO.reviewCount} Google reviews.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-200">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <span>{CLINIC_INFO.fullAddress}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" />
                <span>
                  {CLINIC_INFO.daysOpen}
                  <br />
                  {CLINIC_INFO.timingsMorning} &amp; {CLINIC_INFO.timingsEvening}
                </span>
              </p>
              <a
                href={`tel:${CLINIC_INFO.phoneNumber}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-white transition-colors hover:text-brand-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-accent" />
                <span>Call Clinic (Demo: {CLINIC_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Dental Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-1.5">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                >
                  Meet Our Team
                </Link>
              </li>
              <li>
                <Link
                  href="/results"
                  className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                >
                  Results &amp; Reviews
                </Link>
              </li>
              <li>
                <a
                  href="#book"
                  className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                >
                  Book Appointment
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-white lg:min-h-[34px]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. Pre-sale static demo
            built for preview only — contact numbers use demo placeholders (
            {CLINIC_INFO.whatsappNumber}) and missing photos, bios, or review
            quotes are marked Pending Clinic Approval.
          </p>
        </div>
      </div>
    </footer>
  );
}
