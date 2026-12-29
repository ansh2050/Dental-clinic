export interface DoctorProfile {
  id: string;
  name: string;
  degrees: string;
  role: string;
  photo: string;
  photoStatus: string;
  sourceNote: string;
  education: string;
  experience: string;
  highlights: string[];
  publicServiceRecord?: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-susheel-tanwar",
    name: "Dr. Susheel Tanwar",
    degrees: "BDS (Dental Surgeon)",
    role: "Founder & Dental Surgeon",
    photo: "/images/doctor-1.jpg",
    photoStatus: "Demo Portrait — Replace with real headshot",
    sourceNote: "Verified from clinic storefront",
    education: "Bachelor of Dental Surgery (BDS) — Alma mater pending clinic confirmation",
    experience: "Years of clinical practice — pending clinic confirmation",
    highlights: [
      "Root Canal Treatment & Restorative Care",
      "Fixed Dentures, Zirconia Crowns & Bridges",
      "Dental Implants & Cosmetic Smile Designing",
      "Gentle Preventive Scaling & Family Dentistry",
    ],
    publicServiceRecord:
      "Government of Rajasthan — Medical Officer (if applicable / pending clinic confirmation)",
  },
  {
    id: "dr-sudhir-tanwar",
    name: "Dr. Sudhir Tanwar",
    degrees: "BDS, MSW, PSW (M.Phil), GMCH 32 Chandigarh",
    role: "Dental Surgeon & Specialist",
    photo: "/images/doctor-2.jpg",
    photoStatus: "Demo Portrait — Replace with real headshot",
    sourceNote: "Verified from clinic storefront",
    education: "BDS, MSW, PSW (M.Phil) — GMCH 32 Chandigarh",
    experience: "Years of clinical practice — pending clinic confirmation",
    highlights: [
      "Patient-Centered Consultation & Care Planning",
      "General Dentistry & Cavity Restorations",
      "Comfort-First Approach for Anxious Patients",
      "Preventive Oral Hygiene & Follow-Up Guidance",
    ],
    publicServiceRecord:
      "Public service / clinical affiliation details — pending clinic confirmation",
  },
];
