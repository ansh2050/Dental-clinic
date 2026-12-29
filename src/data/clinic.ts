export const DEMO_WHATSAPP = "91XXXXXXXXXX";
export const DEMO_PHONE = "+91XXXXXXXXXX";

export interface TeamMember {
  id: string;
  name: string;
  qualification: string;
  role: string;
  sourceNote: string;
  bioPlaceholder: string;
  photo: string;
  photoStatus: string;
}

export interface CarouselSlide {
  src: string;
  alt: string;
  label: string;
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

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    src: "/images/clinic-reception.jpg",
    alt: "Minimalist welcoming dental clinic reception preview",
    label: "Calm Modern Clinic",
  },
  {
    src: "/images/clinic-smile.jpg",
    alt: "Healthy bright natural smile preview",
    label: "Healthy Confident Smiles",
  },
  {
    src: "/images/ekdant-storefront.jpg",
    alt: "Ekdant Dental & Implant Clinic storefront in Jagatpura, Jaipur",
    label: "Ekdant Clinic, Jagatpura",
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

export const CLINIC_STANDARDS = [
  {
    title: "Open All 7 Days",
    description: "Morning (9–2) & Evening (5–9) slots daily.",
  },
  {
    title: "4.9★ Google Rated",
    description: "Trusted by 455+ patients in Jagatpura.",
  },
  {
    title: "All Care Under One Roof",
    description: "Cleaning, RCT, implants, braces & smile care.",
  },
  {
    title: "Instant WhatsApp Booking",
    description: "Request your preferred slot in seconds.",
  },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "dr-susheel-tanwar",
    name: "Dr. Susheel Tanwar",
    qualification: "BDS",
    role: "Dental Surgeon",
    sourceNote: "Verified from clinic storefront",
    bioPlaceholder:
      "Bio, registration details, and real clinic headshot will be updated after clinic approval.",
    photo: "/images/doctor-1.jpg",
    photoStatus: "Demo Portrait",
  },
  {
    id: "dr-deepak-singh",
    name: "Dr. Deepak Singh",
    qualification: "MDS",
    role: "Oral Radiologist & Implantologist",
    sourceNote: "Verified from clinic storefront",
    bioPlaceholder:
      "Bio, specialist focus, and real clinic headshot will be updated after clinic approval.",
    photo: "/images/doctor-2.jpg",
    photoStatus: "Demo Portrait",
  },
];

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
