export interface ReviewSlot {
  id: string;
  label: string;
  category: string;
  placeholderNote: string;
}

export interface ResultCaseSlot {
  id: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
  statusNote: string;
}

export const GOOGLE_REVIEW_SUMMARY = {
  rating: "4.9",
  reviewCount: "455+",
  platform: "Google Reviews",
  verifiedNote:
    "Rating and review count verified from Google Maps listing for Ekdant Dental Clinic, Jagatpura, Jaipur.",
  approvalNote:
    "Individual patient quotes and names are intentionally kept blank in this pre-sale demo until the clinic owner selects and approves verified Google reviews to feature.",
} as const;

export const REVIEW_PLACEHOLDER_SLOTS: ReviewSlot[] = [
  {
    id: "review-1",
    label: "Featured Patient Review #1",
    category: "Short Google Card",
    placeholderNote: "Pending Clinic Approval — real Google review snippet to be inserted here.",
  },
  {
    id: "review-2",
    label: "Featured Patient Review #2",
    category: "Short Google Card",
    placeholderNote: "Pending Clinic Approval — real Google review snippet to be inserted here.",
  },
  {
    id: "review-3",
    label: "Featured Patient Review #3",
    category: "Short Google Card",
    placeholderNote: "Pending Clinic Approval — real Google review snippet to be inserted here.",
  },
];

export const LONG_TESTIMONIAL_SLOTS: ReviewSlot[] = [
  {
    id: "testimonial-1",
    label: "Detailed Patient Experience #1",
    category: "Long Testimonial",
    placeholderNote:
      "Pending Clinic Approval — full verified Google review story (e.g., Root Canal / Implant visit) to be placed here after clinic sign-off.",
  },
  {
    id: "testimonial-2",
    label: "Detailed Patient Experience #2",
    category: "Long Testimonial",
    placeholderNote:
      "Pending Clinic Approval — full verified Google review story (e.g., Cleaning / Family care visit) to be placed here after clinic sign-off.",
  },
];

export const RESULT_CASE_SLOTS: ResultCaseSlot[] = [
  {
    id: "case-1",
    title: "Cosmetic Whitening Case",
    serviceSlug: "teeth-whitening",
    serviceLabel: "Teeth Whitening",
    statusNote: "Pending Clinic Approval — consented clinic before/after photos",
  },
  {
    id: "case-2",
    title: "Restorative Crown & Bridge Case",
    serviceSlug: "crown-and-bridge",
    serviceLabel: "Crown & Bridge",
    statusNote: "Pending Clinic Approval — consented clinic before/after photos",
  },
  {
    id: "case-3",
    title: "Orthodontic Alignment Case",
    serviceSlug: "orthodontic-treatment",
    serviceLabel: "Orthodontic Treatment",
    statusNote: "Pending Clinic Approval — consented clinic before/after photos",
  },
  {
    id: "case-4",
    title: "Veneers & Smile Design Case",
    serviceSlug: "veneers-smile-designing",
    serviceLabel: "Veneers & Smile Designing",
    statusNote: "Pending Clinic Approval — consented clinic before/after photos",
  },
];
