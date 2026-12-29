import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CheckCircle2, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { SERVICE_FAQS } from "@/data/faqs";
import { WhatsAppIcon } from "@/components/BrandIcons";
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

      {/* Hero with Service Photo */}
      <section className="px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              {service.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted sm:text-base">
              {service.overview}
            </p>

            <ul className="mt-5 space-y-2">
              {service.idealFor.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm text-ink-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-bold text-white shadow-soft transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Book {service.shortTitle}</span>
              </a>
              <a
                href={`tel:${CLINIC_INFO.phoneNumber}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-brand-dark hover:bg-brand-light hover:text-brand"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-soft">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Simple 4-Step Process */}
      <section className="border-y border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            How It Works
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-ink-subtle">{service.visitNote}</p>
        </div>
      </section>

      {/* Related Services with Photos */}
      <section className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Related Services
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-brand/40 hover:shadow-soft"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-ink group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs & Booking Form on Lower Section */}
      <section className="border-t border-slate-200 bg-surface px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-4 text-2xl font-bold tracking-tight text-ink">
              {service.shortTitle} FAQs
            </h2>
            <FaqAccordion items={faqs} idPrefix={`faq-${service.slug}`} />
          </div>
          <div className="lg:col-span-6">
            <BookingForm
              defaultService={service.title}
              heading={`Book ${service.shortTitle}`}
              subheading="Service pre-selected below."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
