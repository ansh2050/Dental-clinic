import { GOOGLE_MAPS_EMBED_URL, CLINIC_INFO } from "@/data/clinic";

export default function ClinicMap() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm">
      <iframe
        title={`Interactive Google Map for ${CLINIC_INFO.fullName}`}
        src={GOOGLE_MAPS_EMBED_URL}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[320px] w-full border-0 md:h-[420px]"
      />
    </div>
  );
}
