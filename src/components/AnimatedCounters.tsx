"use client";

import { useEffect, useRef, useState } from "react";
import { Anchor, Crown, ShieldCheck, Smile, Sparkles } from "lucide-react";
import type { ImpactStat } from "@/data/clinic";

interface AnimatedCountersProps {
  stats: ImpactStat[];
}

function StatIcon({ icon }: { icon: ImpactStat["icon"] }) {
  const cls = "h-7 w-7 stroke-[1.6] text-brand sm:h-8 sm:w-8";
  switch (icon) {
    case "smile":
      return <Smile className={cls} aria-hidden="true" />;
    case "crown":
      return <Crown className={cls} aria-hidden="true" />;
    case "star":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "implant":
      return <Anchor className={cls} aria-hidden="true" />;
  }
}

function formatNumber(val: number, decimals = 0): string {
  if (decimals > 0) {
    return val.toFixed(decimals);
  }
  return Math.round(val).toLocaleString("en-US");
}

function CounterCard({
  stat,
  started,
  staggered,
  spanOnMobile,
}: {
  stat: ImpactStat;
  started: boolean;
  staggered: boolean;
  spanOnMobile: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!started) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(stat.value);
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    let frameId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(stat.value * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
      }
    }

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [started, stat.value]);

  return (
    <div
      className={`flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white px-3 py-6 text-center shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:px-4 ${
        staggered ? "lg:mt-8" : "lg:mb-8"
      } ${spanOnMobile ? "col-span-2 sm:col-span-1" : ""}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light/70">
        <StatIcon icon={stat.icon} />
      </div>
      <p className="text-2xl font-bold tracking-tight text-brand-dark tabular-nums sm:text-[28px]">
        {formatNumber(started ? displayValue : 0, stat.decimals)}
        <span className="text-brand-accent">{stat.suffix}</span>
      </p>
      <p className="mt-1.5 text-xs font-medium leading-snug text-ink-muted sm:text-[13px]">
        {stat.label}
      </p>
    </div>
  );
}

export default function AnimatedCounters({ stats }: AnimatedCountersProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="numbers-heading"
      className="border-y border-slate-200 bg-gradient-to-b from-[#FAF8F4] via-surface to-white px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            Our Track Record
          </p>
          <h2
            id="numbers-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Numbers That Matter
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:mt-10 lg:grid-cols-5 lg:items-start">
          {stats.map((stat, index) => (
            <CounterCard
              key={stat.id}
              stat={stat}
              started={hasStarted}
              staggered={index % 2 === 1}
              spanOnMobile={index === stats.length - 1 && stats.length % 2 === 1}
            />
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-ink-subtle sm:text-xs">
          Demo template figures — customized with verified clinic records upon
          launch.
        </p>
      </div>
    </section>
  );
}
