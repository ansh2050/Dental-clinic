import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Info,
  Phone,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { SERVICE_FAQS } from "@/data/faqs";
import { ServiceIcon, WhatsAppIcon } from "@/components/BrandIcons";
import PortraitVideoSlot from "@/components/PortraitVideoSlot";
import FaqAccordion from "@/components/FaqAccordion";
import BookingForm from "@/components/BookingForm";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: `Service Not Found | ${CLINIC_INFO.name}` };
  }
  return {
    title: `${service.title} | ${CLINIC_INFO.name}`,
    description: `${service.summary} Available at ${CLINIC_INFO.name}, Jagatpura, Jaipur.`,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  const faqs = SERVICE_FAQS[service.slug] ?? [];
  const related = getRelatedServices(service);

  return (
    <div className="w-full">
      {/* Breadcrumbs */}
      <div className="border-b border-slate-200 bg-surface px-4 py-3 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 text-xs text-ink-muted sm:text-[13px]"
        >
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <Link href="/#services" className="hover:text-brand">
            Services
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-medium text-ink">{service.title}</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand">
              <ServiceIcon icon={service.icon} className="h-3.5 w-3.5" />
              <span>{service.category}</span>
            </div>

            <h1 className="mt-4 text-[28px] font-bold leading-[1.18] tracking-tight text-ink sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-lg">
              {service.overview}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book"
                className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-[15px] font-bold text-white shadow-soft transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Book {service.shortTitle}</span>
              </a>
              <a
                href={`tel:${CLINIC_INFO.phoneNumber}`}
                className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-brand-dark transition-colors hover:border-brand/40 hover:bg-brand-light hover:text-brand"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
            </div>

            {/* Who It Helps */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-surface p-5 sm:p-6">
              <h2 className="text-base font-bold text-ink">
                Common Reasons Patients Enquire
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {service.idealFor.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs leading-relaxed text-ink-subtle ring-1 ring-slate-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{service.visitNote}</span>
              </p>
            </div>
          </div>

          {/* 9:16 Video Slot */}
          <div className="lg:col-span-5">
            <PortraitVideoSlot title={service.videoTitle} />
          </div>
        </div>
      </section>

      {/* Step-by-Step Procedure */}
      <section className="border-y border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Step-by-Step Visit
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              What happens during {service.title}
            </h2>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs & Pre-selected Booking Form */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Common Questions
            </p>
            <h2 className="mt-2 mb-6 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {service.shortTitle} FAQs
            </h2>
            <FaqAccordion items={faqs} idPrefix={`faq-${service.slug}`} />
          </div>

          <div className="lg:col-span-6">
            <BookingForm
              defaultService={service.title}
              heading={`Book ${service.shortTitle}`}
              subheading="Your selected service is already filled in below. Choose a preferred day and slot to prepare your WhatsApp message."
            />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-surface px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            Related Services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand/40 hover:shadow-soft"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand">
                  <ServiceIcon icon={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-base font-bold text-ink group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-ink-muted">
                  {item.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  View details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
