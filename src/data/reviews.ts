export interface ReviewCardItem {
  id: string;
  authorLabel: string;
  tag: string;
  avatar?: string;
  initial: string;
  avatarBg: string;
  sampleQuote: string;
}

export interface ResultCaseItem {
  id: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
  image: string;
  caption: string;
}

export const GOOGLE_REVIEW_SUMMARY = {
  rating: "4.9",
  reviewCount: "455+",
  platform: "Google Reviews",
  verifiedNote:
    "Rating & review count verified from Google Maps for Ekdant Dental Clinic, Jagatpura, Jaipur.",
  demoNote:
    "Preview layout with sample imagery — swap in approved real Google review quotes & consented patient photos before launch.",
} as const;

export const REVIEW_CARDS: ReviewCardItem[] = [
  {
    id: "review-1",
    authorLabel: "Patient 1",
    tag: "Regular Patient",
    avatar: "/images/avatar-1.jpg",
    initial: "P",
    avatarBg: "bg-brand",
    sampleQuote:
      "Real verified Google review quote will appear here after clinic approval.",
  },
  {
    id: "review-2",
    authorLabel: "Patient 2",
    tag: "Regular Patient",
    initial: "P2",
    avatarBg: "bg-emerald-600",
    sampleQuote:
      "Real verified Google review quote will appear here after clinic approval.",
  },
  {
    id: "review-3",
    authorLabel: "Patient 3",
    tag: "Family Visit",
    initial: "P3",
    avatarBg: "bg-amber-600",
    sampleQuote:
      "Real verified Google review quote will appear here after clinic approval.",
  },
];

export const RESULT_CASE_ITEMS: ResultCaseItem[] = [
  {
    id: "case-whitening",
    title: "Teeth Whitening",
    serviceSlug: "teeth-whitening",
    serviceLabel: "Teeth Whitening",
    image: "/images/ba-whitening.jpg",
    caption: "Before / After preview",
  },
  {
    id: "case-aligners",
    title: "Braces & Aligners",
    serviceSlug: "orthodontic-treatment",
    serviceLabel: "Orthodontic Treatment",
    image: "/images/ba-aligners.jpg",
    caption: "Before / After preview",
  },
  {
    id: "case-crowns",
    title: "Crowns & Veneers",
    serviceSlug: "veneers-smile-designing",
    serviceLabel: "Veneers & Smile Designing",
    image: "/images/ba-crowns.jpg",
    caption: "Before / After preview",
  },
  {
    id: "case-smile",
    title: "Root Canal & Smile Care",
    serviceSlug: "root-canal-treatment",
    serviceLabel: "Root Canal Treatment",
    image: "/images/clinic-smile.jpg",
    caption: "Sample smile outcome",
  },
];
