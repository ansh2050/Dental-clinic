"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CarouselSlide } from "@/data/clinic";

interface ClinicCarouselProps {
  slides: CarouselSlide[];
}

export default function ClinicCarousel({ slides }: ClinicCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  function prev() {
    setActive((idx) => (idx - 1 + slides.length) % slides.length);
  }

  function next() {
    setActive((idx) => (idx + 1) % slides.length);
  }

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-soft"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Clinic preview gallery"
    >
      {/* Slides Track */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.src} className="relative h-full w-full shrink-0">
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent px-5 pb-4 pt-12">
                <p className="text-sm font-semibold text-white sm:text-base">
                  {slide.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Buttons */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 bg-white py-3">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${slide.label}`}
            aria-current={index === active}
            className={`h-2 rounded-full transition-all ${
              index === active
                ? "w-7 bg-brand"
                : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
