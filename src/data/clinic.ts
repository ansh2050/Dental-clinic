export const DEMO_WHATSAPP = "91XXXXXXXXXX";
export const DEMO_PHONE = "+91XXXXXXXXXX";

export interface CarouselSlide {
  src: string;
  alt: string;
  label: string;
}

export interface ImpactStat {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  icon: "smile" | "crown" | "star" | "shield" | "implant";
}

export const CLINIC_INFO = {
  name: "Ekdant Dental Clinic",
  fullName: "Ekdant Dental & Implant Clinic",
  hindiName: "एकदंत दातों का अस्पताल",
  tagline: "Calm, modern dental care in Jagatpura, Jaipur.",
  addressLine1: "SKIT College Rd, Shiv Officers Colony",
  addressLine2: "Shiksha Vihar, Jagatpura, Jaipur 302017",
  fullAddress:
    "SKIT College Rd, Shiv Officers Colony, Shiksha Vihar, Jagatpura, Jaipur 302017",
  rating: "4.9",
  reviewCount: "455+",
  timingsShort: "Mon–Sun · 9 AM–2 PM & 5 PM–9 PM",
  timingsMorning: "9:00 AM – 2:00 PM",
  timingsEvening: "5:00 PM – 9:00 PM",
  daysOpen: "Open All 7 Days (Mon–Sun)",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ekdant+Dental+Clinic+SKIT+College+Rd+Jagatpura+Jaipur+302017",
  whatsappNumber: DEMO_WHATSAPP,
  phoneNumber: DEMO_PHONE,
  phoneDisplay: "+91 XXXXX XXXXX",
} as const;

// Replace this with the exact "Share -> Embed a map" iframe src URL from Google Maps if needed.
export const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Ekdant+Dental+Clinic,+SKIT+College+Rd,+Jagatpura,+Jaipur+302017&t=&z=16&ie=UTF8&iwloc=&output=embed";

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "happy-smiles",
    value: 10000,
    suffix: "+",
    label: "Happy Smiles Delivered",
    icon: "smile",
  },
  {
    id: "crowns",
    value: 2500,
    suffix: "+",
    label: "Crowns",
    icon: "crown",
  },
  {
    id: "rating",
    value: 4.9,
    decimals: 1,
    suffix: "★",
    label: "Rating",
    icon: "star",
  },
  {
    id: "rcts",
    value: 3000,
    suffix: "+",
    label: "RCT's",
    icon: "shield",
  },
  {
    id: "implants",
    value: 1000,
    suffix: "+",
    label: "Dental Implants",
    icon: "implant",
  },
];

export const FOUNDER_SPOTLIGHT = {
  heading: "Meet the Founder",
  name: "Dr. Susheel Tanwar",
  qualification: "BDS · Dental Surgeon",
  photo: "/images/doctor-1.jpg",
  photoNote: "Demo Portrait",
  vision:
    "Deliver honest, gentle, and modern dental care in Jagatpura where every patient feels heard and informed before treatment begins.",
  mission:
    "Combine clean clinical protocols, transparent communication, and flexible morning & evening hours across all 7 days for families and students.",
} as const;

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    src: "/images/gallery/exterior-clinic.webp",
    alt: "Ekdant Dental & Implant Clinic exterior entrance on SKIT College Rd, Jagatpura",
    label: "Ekdant Clinic, Jagatpura",
  },
  {
    src: "/images/gallery/interior-operatory.webp",
    alt: "Treatment room with dental chair and UV sterilizer inside Ekdant Dental Clinic",
    label: "Clean Treatment Room",
  },
  {
    src: "/images/gallery/interior-waiting.webp",
    alt: "Sunlit waiting area inside Ekdant Dental Clinic",
    label: "Welcoming Waiting Area",
  },
];

export const TIME_SLOTS = [
  "Morning (9:00 AM – 11:30 AM)",
  "Late Morning (11:30 AM – 2:00 PM)",
  "Evening (5:00 PM – 7:00 PM)",
  "Late Evening (7:00 PM – 9:00 PM)",
] as const;

export const DAY_OPTIONS = [
  "Today",
  "Tomorrow",
  "This Weekend",
  "Next Available Day",
] as const;

export function buildWhatsAppBookingMessage(params: {
  fullName: string;
  phone: string;
  service: string;
  preferredSlot: string;
}): string {
  return [
    `Hello ${CLINIC_INFO.name}, I would like to request an appointment:`,
    `• Name: ${params.fullName.trim()}`,
    `• Phone: ${params.phone.trim()}`,
    `• Service: ${params.service}`,
    `• Preferred Slot: ${params.preferredSlot}`,
    ``,
    `Sent via the Ekdant Dental Clinic website demo.`,
  ].join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(serviceName?: string): string {
  const msg = serviceName
    ? `Hello ${CLINIC_INFO.name}, I would like to enquire about ${serviceName} and book an appointment.`
    : `Hello ${CLINIC_INFO.name}, I would like to book a dental appointment.`;
  return buildWhatsAppUrl(msg);
}
