"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  SERVICES,
  SERVICE_GROUPS,
  getServicesByGroup,
} from "@/data/services";
import { EkdantLogoMark } from "@/components/BrandIcons";

export default function Navbar() {
  const pathname = usePathname();
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDesktopDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDesktopDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isServicesActive = pathname?.startsWith("/services");

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 text-ink transition-opacity hover:opacity-90"
          aria-label={`${CLINIC_INFO.name} Home`}
        >
          <EkdantLogoMark className="h-9 w-9 shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-bold tracking-tight text-brand-dark sm:text-base">
              EKDANT
            </span>
            <span className="text-[11px] font-medium text-ink-muted">
              Dental &amp; Implant Clinic
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/")
                ? "bg-brand-light text-brand"
                : "text-ink-muted hover:bg-surface hover:text-ink"
            }`}
          >
            Home
          </Link>

          {/* 3-Column Desktop Mega-Menu for all 15 Services */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDesktopDropdownOpen((prev) => !prev)}
              aria-expanded={desktopDropdownOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isServicesActive || desktopDropdownOpen
                  ? "bg-brand-light text-brand"
                  : "text-ink-muted hover:bg-surface hover:text-ink"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  desktopDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {desktopDropdownOpen && (
              <div
                role="menu"
                className="fixed left-1/2 top-[68px] z-50 w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-5 shadow-float"
              >
                <div className="grid grid-cols-3 gap-6">
                  {SERVICE_GROUPS.map((group) => (
                    <div key={group}>
                      <p className="mb-2.5 border-b border-slate-100 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                        {group}
                      </p>
                      <div className="flex flex-col gap-0.5">
                        {getServicesByGroup(group).map((service) => {
                          const active = pathname?.startsWith(
                            `/services/${service.slug}`
                          );
                          return (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              role="menuitem"
                              onClick={() => setDesktopDropdownOpen(false)}
                              className={`rounded-lg px-2.5 py-2 text-sm transition-colors ${
                                active
                                  ? "bg-brand-light font-semibold text-brand"
                                  : "font-medium text-ink hover:bg-surface"
                              }`}
                            >
                              {service.title}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/team"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/team")
                ? "bg-brand-light text-brand"
                : "text-ink-muted hover:bg-surface hover:text-ink"
            }`}
          >
            Team
          </Link>

          <Link
            href="/results"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive("/results")
                ? "bg-brand-light text-brand"
                : "text-ink-muted hover:bg-surface hover:text-ink"
            }`}
          >
            Results &amp; Reviews
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex">
          <a
            href="#book"
            className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-brand px-5 py-2 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-ink transition-colors hover:bg-surface lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-4rem)] overflow-y-auto px-4 pb-24 pt-3"
          >
            <div className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-[15px] font-medium transition-colors ${
                  isActive("/")
                    ? "bg-brand-light text-brand"
                    : "text-ink hover:bg-surface"
                }`}
              >
                Home
              </Link>

              {/* Expandable Services Accordion (all 15 services) */}
              <div className="rounded-xl border border-slate-100 bg-surface/60">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 text-[15px] font-medium text-ink transition-colors hover:bg-surface"
                >
                  <span>Services ({SERVICES.length})</span>
                  <ChevronDown
                    className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="accordion-content"
                  data-open={mobileServicesOpen}
                >
                  <div className="accordion-inner">
                    <div className="flex flex-col gap-0.5 px-2 pb-2">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm transition-colors ${
                            pathname?.startsWith(`/services/${service.slug}`)
                              ? "bg-white font-semibold text-brand shadow-sm"
                              : "text-ink-muted hover:bg-white hover:text-ink"
                          }`}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/team"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-[15px] font-medium transition-colors ${
                  isActive("/team")
                    ? "bg-brand-light text-brand"
                    : "text-ink hover:bg-surface"
                }`}
              >
                Team
              </Link>

              <Link
                href="/results"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-[15px] font-medium transition-colors ${
                  isActive("/results")
                    ? "bg-brand-light text-brand"
                    : "text-ink hover:bg-surface"
                }`}
              >
                Results &amp; Reviews
              </Link>

              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-xl bg-whatsapp px-4 text-[15px] font-semibold text-white shadow-soft transition-colors hover:bg-whatsapp-dark"
              >
                Book Appointment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
