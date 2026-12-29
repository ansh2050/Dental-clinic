import type { RoadmapStep } from "@/data/services";

interface ProcessRoadmapProps {
  steps: [RoadmapStep, RoadmapStep, RoadmapStep, RoadmapStep];
  serviceTitle: string;
}

export default function ProcessRoadmap({
  steps,
  serviceTitle,
}: ProcessRoadmapProps) {
  return (
    <div aria-label={`Treatment roadmap for ${serviceTitle}`}>
      {/* Desktop: Connected Horizontal 4-Step Roadmap */}
      <ol className="relative hidden grid-cols-4 gap-5 md:grid">
        {/* Subtle connecting horizontal line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 h-[2px] bg-gradient-to-r from-brand/25 via-brand-accent/60 to-brand/25"
        />

        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative flex flex-col items-center text-center"
          >
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand bg-white text-base font-bold text-brand shadow-sm">
              {index + 1}
            </div>
            <h3 className="mt-4 text-sm font-bold leading-snug text-ink lg:text-[15px]">
              {step.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted lg:text-[13px]">
              {step.note}
            </p>
          </li>
        ))}
      </ol>

      {/* Mobile: Vertical Left-Rail Timeline Stepper */}
      <ol className="relative space-y-5 pl-12 md:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-[19px] top-5 w-[2px] bg-brand/25"
        />
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <span className="absolute -left-12 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-brand bg-white text-sm font-bold text-brand shadow-sm">
              {index + 1}
            </span>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {step.note}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
