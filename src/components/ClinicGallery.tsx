"use client";

import { useEffect, useState } from "react";
import { Image as ImageIcon, X, ZoomIn } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  badge?: string;
}

type TabKey = "exterior" | "interior" | "patients";

const GALLERY_TABS: { key: TabKey; label: string; items: GalleryItem[] }[] = [
  {
    key: "exterior",
    label: "Exterior (Road View)",
    items: [
      {
        src: "/images/gallery/exterior-clinic.webp",
        alt: "Ekdant Dental & Implant Clinic front entrance on SKIT College Rd, Jagatpura",
        title: "Main Storefront — SKIT College Rd",
        badge: "Actual Clinic Photo",
      },
      {
        src: "/images/gallery/exterior-alt.webp",
        alt: "Ekdant Dental Care exterior glass door view",
        title: "Clinic Entrance View",
        badge: "Actual Clinic Photo",
      },
    ],
  },
  {
    key: "interior",
    label: "Interior (Treatment & Waiting)",
    items: [
      {
        src: "/images/gallery/interior-operatory.webp",
        alt: "Ekdant Dental Clinic treatment room with dental chair and UV sterilizer",
        title: "Treatment Room & UV Sterilizer",
        badge: "Actual Clinic Photo",
      },
      {
        src: "/images/gallery/interior-waiting.webp",
        alt: "Sunlit waiting area inside Ekdant Dental Clinic",
        title: "Waiting Area & Frosted Door",
        badge: "Actual Clinic Photo",
      },
    ],
  },
  {
    key: "patients",
    label: "Patients & Dental Care",
    items: [
      {
        src: "/images/gallery/patient-care.jpg",
        alt: "Gentle dental check-up and patient care demo photo",
        title: "Patient Check-Up & Care",
        badge: "Demo Preview",
      },
      {
        src: "/images/results/whitening-ba.jpg",
        alt: "Teeth whitening before and after demo result",
        title: "Teeth Whitening",
        badge: "Demo Sample Case",
      },
      {
        src: "/images/results/aligners-ba.jpg",
        alt: "Aligners before and after demo result",
        title: "Braces & Aligners",
        badge: "Demo Sample Case",
      },
      {
        src: "/images/results/veneers-ba.jpg",
        alt: "Crowns and veneers before and after demo result",
        title: "Crowns & Veneers",
        badge: "Demo Sample Case",
      },
      {
        src: "/images/results/rct-restore-ba.jpg",
        alt: "Root canal restoration before and after demo result",
        title: "Root Canal & Smile Care",
        badge: "Demo Sample Case",
      },
    ],
  },
];

function GalleryCard({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => !failed && onOpen(item)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:border-brand/40 hover:shadow-soft focus-visible:outline-brand"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-ink-subtle">
            <ImageIcon className="h-7 w-7 opacity-60" aria-hidden="true" />
            <span className="mt-2 text-xs">Image coming soon</span>
          </div>
        ) : (
          <>
            <img
              src={item.src}
              alt={item.alt}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/55 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </span>
          </>
        )}
        {item.badge && !failed && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-slate-900/70 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            {item.badge}
          </span>
        )}
      </div>
      <div className="px-4 py-3">
        <p className="text-sm font-semibold text-ink group-hover:text-brand">
          {item.title}
        </p>
      </div>
    </button>
  );
}

export default function ClinicGallery() {
  const [activeTab, setActiveTab] = useState<TabKey>("exterior");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxItem(null);
    }
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [lightboxItem]);

  const currentTab =
    GALLERY_TABS.find((tab) => tab.key === activeTab) ?? GALLERY_TABS[0];

  return (
    <section
      aria-labelledby="clinic-gallery-heading"
      className="border-t border-slate-200 bg-white px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Clinic Tour
            </p>
            <h2
              id="clinic-gallery-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Inside Our Clinic &amp; Patient Gallery
            </h2>
          </div>

          {/* 3 Clean Tabs */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_TABS.map((tab) => {
              const selected = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`min-h-[42px] rounded-full px-4 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? "bg-brand text-white shadow-sm"
                      : "border border-slate-200 bg-surface text-ink-muted hover:border-brand/30 hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid for Active Tab */}
        <div
          role="tabpanel"
          className={`mt-6 grid gap-4 ${
            currentTab.items.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {currentTab.items.map((item) => (
            <GalleryCard
              key={item.src}
              item={item}
              onOpen={setLightboxItem}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Preview */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-float"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/75 text-white hover:bg-slate-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="max-h-[75vh] w-full object-contain bg-slate-950"
            />
            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              <p className="text-sm font-bold text-ink">{lightboxItem.title}</p>
              {lightboxItem.badge && (
                <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  {lightboxItem.badge}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
