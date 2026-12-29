export interface FaqItem {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: "What are the clinic timings?",
    answer:
      "Open all 7 days (Mon–Sun): 9:00 AM – 2:00 PM & 5:00 PM – 9:00 PM.",
  },
  {
    question: "How does WhatsApp booking work?",
    answer:
      "Fill in your name, phone, service, and preferred slot. Tapping Book via WhatsApp opens a pre-filled message ready to send. Copy Message and Call Clinic are always available as backups.",
  },
  {
    question: "Where is Ekdant Dental Clinic located?",
    answer:
      "SKIT College Rd, Shiv Officers Colony, Shiksha Vihar, Jagatpura, Jaipur 302017.",
  },
  {
    question: "Are treatment costs confirmed before starting?",
    answer:
      "Yes — your dentist explains options and exact fees after a quick in-clinic exam before any treatment begins.",
  },
];

export const DEFAULT_SERVICE_FAQS: FaqItem[] = [
  {
    question: "Will the appointment be comfortable?",
    answer:
      "Yes. Local numbing is used whenever needed, and your dentist checks in calmly throughout every step.",
  },
  {
    question: "How many visits are usually required?",
    answer:
      "It depends on your tooth condition and exam. Your dentist shares the exact visit plan clearly during consultation.",
  },
  {
    question: "How do I book my preferred slot?",
    answer:
      "Scroll to the booking form below, pick your day and time slot, and tap Book via WhatsApp.",
  },
];

export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  "root-canal-treatment": [
    {
      question: "Is a root canal painful?",
      answer:
        "Local numbing keeps the tooth comfortable throughout. Most patients feel gentle pressure rather than sharp pain.",
    },
    {
      question: "Will I need a crown afterwards?",
      answer:
        "Back chewing teeth often benefit from a protective crown after a root canal. Your dentist advises based on tooth strength.",
    },
    {
      question: "How many visits does it take?",
      answer:
        "Depending on infection level, it may take one or two visits. Your X-ray helps confirm the exact schedule.",
    },
  ],
  "dental-implants": [
    {
      question: "How long do dental implants last?",
      answer:
        "With good brushing, flossing, and regular check-ups, implants are designed as a long-term fixed solution.",
    },
    {
      question: "Am I suitable for an implant?",
      answer:
        "Gum health and jawbone support determine suitability, which your dentist checks calmly with an exam and X-ray.",
    },
    {
      question: "How does the process happen?",
      answer:
        "Placement is done under local numbing, followed by healing and attaching your custom natural-looking crown.",
    },
  ],
  "teeth-whitening-scaling-and-polishing": [
    {
      question: "Is professional whitening safe for enamel?",
      answer:
        "Yes — gums are shielded and the dentist checks tooth health first before applying supervised brightening gel.",
    },
    {
      question: "Does it lighten existing crowns or fillings?",
      answer:
        "Whitening brightens natural tooth enamel only; existing crowns, veneers, or fillings keep their shade.",
    },
    {
      question: "How long does it take?",
      answer:
        "Most combined cleaning and whitening sessions are completed comfortably in a single visit.",
    },
  ],
  aligners: [
    {
      question: "Are clear aligners noticeable?",
      answer:
        "No, they are thin, transparent trays designed to fit snugly over your teeth.",
    },
    {
      question: "Can I remove them to eat and brush?",
      answer:
        "Yes — remove aligners for meals and regular brushing, then place them back as directed.",
    },
    {
      question: "Will I need retainers after finishing?",
      answer:
        "Yes, retainers keep your newly aligned teeth steady long-term.",
    },
  ],
};
