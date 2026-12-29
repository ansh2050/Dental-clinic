import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { DEFAULT_SERVICE_FAQS, SERVICE_FAQS } from "@/data/faqs";
import ProcessRoadmap from "@/components/ProcessRoadmap";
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

  const faqs = SERVICE_FAQS[service.slug] ?? DEFAULT_SERVICE_FAQS;

  return (
    <div className="w-full">
      {/* 1. What It Is (Breadcrumb + Title + Short Plain-English Explanation + Service Photo) */}
      <section className="border-b border-slate-200 bg-surface px-4 pb-10 pt-4 sm:px-6 sm:pb-12 sm:pt-5">
        <div className="mx-auto max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted sm:text-[13px]"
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

          <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                {service.group}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[17px]">
                {service.explanation}
              </p>
            </div>
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Patient Roadmap */}
      <section className="border-b border-slate-200 bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Your Visit Journey
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Patient Roadmap
            </h2>
          </div>
          <ProcessRoadmap steps={service.roadmap} serviceTitle={service.title} />
        </div>
      </section>

      {/* 3. Before & After Visual + Compact FAQ */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Real Transformation
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {service.beforeAfterLabel}
          </p>

          <div className="relative mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-soft">
            <img
              src={service.beforeAfterImage}
              alt={`${service.title} — ${service.beforeAfterLabel}`}
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              Illustrative Demo Result
            </span>
          </div>

          <div className="mt-10">
            <h3 className="mb-4 text-xl font-bold tracking-tight text-ink">
              Common Questions
            </h3>
            <FaqAccordion items={faqs} idPrefix={`faq-${service.slug}`} />
          </div>
        </div>
      </section>

      {/* 4. Bottom Booking Form (#book, pre-selected service) */}
      <section className="border-t border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-2xl">
          <BookingForm
            defaultService={service.title}
            heading={`Book ${service.shortTitle}`}
            subheading="Service pre-selected — send your WhatsApp request below."
          />
        </div>
      </section>
    </div>
  );
}
