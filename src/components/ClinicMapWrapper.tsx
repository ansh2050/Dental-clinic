"use client";

import dynamic from "next/dynamic";

const ClinicMap = dynamic(() => import("@/components/ClinicMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[260px] w-full items-center justify-center bg-surface text-sm text-ink-muted sm:h-[300px]">
      Loading interactive map…
    </div>
  ),
});

export default function ClinicMapWrapper() {
  return (
    <div className="relative z-0 overflow-hidden rounded-t-2xl border-b border-slate-200 bg-surface">
      <ClinicMap />
    </div>
  );
}
