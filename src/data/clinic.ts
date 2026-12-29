export const DEMO_WHATSAPP = "91XXXXXXXXXX";
export const DEMO_PHONE = "+91XXXXXXXXXX";

export interface TeamMember {
  id: string;
  name: string;
  qualification: string;
  role: string;
  sourceNote: string;
  bioPlaceholder: string;
  photoStatus: string;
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
    description:
      "Consistent morning (9 AM–2 PM) and evening (5 PM–9 PM) consultation slots so appointments fit around work and college hours.",
    icon: "calendar",
  },
  {
    title: "4.9★ Google Rated",
    description:
      "Trusted by Jagatpura families and students with 455+ Google reviews highlighting the clinic's patient-first approach.",
    icon: "star",
  },
  {
    title: "Comprehensive Care",
    description:
      "From routine scaling and root canals to implants, orthodontics, crowns, and smile designing under one roof.",
    icon: "shield",
  },
  {
    title: "Easy WhatsApp Booking",
    description:
      "Request your preferred day and time slot in under a minute—no apps, accounts, or unnecessary personal details required.",
    icon: "message",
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
      "Doctor profile photo, registration number, years of experience, and detailed clinical bio — Pending Clinic Approval.",
    photoStatus: "Pending Clinic Approval",
  },
  {
    id: "dr-deepak-singh",
    name: "Dr. Deepak Singh",
    qualification: "MDS",
    role: "Oral Radiologist & Implantologist",
    sourceNote: "Verified from clinic storefront",
    bioPlaceholder:
      "Doctor profile photo, registration number, specialist focus, and consultation schedule — Pending Clinic Approval.",
    photoStatus: "Pending Clinic Approval",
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
