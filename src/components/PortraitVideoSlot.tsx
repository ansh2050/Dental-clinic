import { Play } from "lucide-react";

interface PortraitVideoSlotProps {
  title: string;
  caption?: string;
}

export default function PortraitVideoSlot({
  title,
  caption = "Vertical clinic reel or doctor walkthrough will be placed here before launch.",
}: PortraitVideoSlotProps) {
  return (
    <div className="mx-auto w-full max-w-[280px] sm:max-w-[300px]">
      <div className="relative flex aspect-[9/16] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-surface p-6 text-center shadow-soft">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-brand/20 bg-white text-brand shadow-sm">
          <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle ring-1 ring-slate-200">
          Pending Clinic Approval
        </span>
        <p className="mt-3 text-sm font-semibold leading-snug text-ink">
          {title}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">{caption}</p>
        <p className="mt-4 text-[11px] font-medium text-ink-subtle">
          9:16 Portrait Video Slot
        </p>
      </div>
    </div>
  );
}
