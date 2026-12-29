export interface ProcedureStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  overview: string;
  image: string;
  idealFor: string[];
  steps: ProcedureStep[];
  visitNote: string;
  videoTitle: string;
  relatedSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    category: "Restorative",
    summary: "Save infected teeth gently and relieve toothache.",
    overview:
      "When deep decay reaches the inner pulp of a tooth, a root canal cleans the inside carefully and seals the tooth to preserve your natural structure.",
    image: "/images/service-extraction.jpg",
    idealFor: [
      "Persistent toothache or hot/cold sensitivity",
      "Deep cavities affecting the tooth nerve",
      "Gum tenderness near a specific tooth",
      "Cracked or injured teeth",
    ],
    steps: [
      {
        title: "Exam & X-Ray",
        description: "Check root shape and decay depth with imaging.",
      },
      {
        title: "Local Numbing",
        description: "Area is numbed thoroughly for a calm visit.",
      },
      {
        title: "Gentle Cleaning",
        description: "Affected tissue is cleared and canals cleaned.",
      },
      {
        title: "Seal & Plan",
        description: "Tooth is sealed; crown advised if needed.",
      },
    ],
    visitNote:
      "Exact number of visits and crown advice depend on your in-clinic exam.",
    videoTitle: "Root Canal Treatment Overview",
    relatedSlugs: ["crown-and-bridge", "scaling-and-polishing", "surgical-extraction"],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    category: "Replacement",
    summary: "Fixed, natural-looking replacement for missing teeth.",
    overview:
      "A small biocompatible post replaces a missing tooth root and supports a custom shade-matched crown for comfortable chewing.",
    image: "/images/clinic-reception.jpg",
    idealFor: [
      "One or more missing teeth",
      "Fixed alternative to removable dentures",
      "Supporting neighbouring tooth alignment",
      "Replacing a non-restorable tooth",
    ],
    steps: [
      {
        title: "Consultation",
        description: "Review bone support, gum health, and bite.",
      },
      {
        title: "Placement",
        description: "Implant post positioned under local anaesthesia.",
      },
      {
        title: "Healing",
        description: "Bone bonds securely with routine follow-ups.",
      },
      {
        title: "Crown Fit",
        description: "Custom natural-looking crown attached.",
      },
    ],
    visitNote: "Implant timelines vary by bone health and healing.",
    videoTitle: "Dental Implants Step by Step",
    relatedSlugs: ["crown-and-bridge", "surgical-extraction", "veneers-smile-designing"],
  },
  {
    slug: "scaling-and-polishing",
    title: "Scaling & Polishing",
    shortTitle: "Scaling & Polishing",
    category: "Preventive",
    summary: "Professional cleaning for healthy gums and fresh breath.",
    overview:
      "Gentle ultrasonic scaling removes plaque and hardened tartar along the gumline, followed by smooth polishing to lift light surface stains.",
    image: "/images/service-scaling.jpg",
    idealFor: [
      "Tartar buildup along the gumline",
      "Bleeding gums while brushing",
      "Persistent bad breath",
      "Routine 6-month check-ups",
    ],
    steps: [
      {
        title: "Gum Check",
        description: "Quick review of plaque and gum health.",
      },
      {
        title: "Ultrasonic Scaling",
        description: "Gently loosens hardened tartar deposits.",
      },
      {
        title: "Polishing",
        description: "Smooths enamel and lifts surface stains.",
      },
      {
        title: "Care Tips",
        description: "Simple daily brushing & flossing guidance.",
      },
    ],
    visitNote: "Most routine cleanings finish in a single visit.",
    videoTitle: "Inside a Cleaning Visit",
    relatedSlugs: ["teeth-whitening", "root-canal-treatment", "veneers-smile-designing"],
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    shortTitle: "Teeth Whitening",
    category: "Cosmetic",
    summary: "Dentist-supervised brightening for everyday stains.",
    overview:
      "Safe, supervised teeth brightening with gum protection helps reduce staining from tea, coffee, or everyday habits.",
    image: "/images/service-whitening.jpg",
    idealFor: [
      "Tea or coffee discolouration",
      "Weddings or special occasions",
      "Supervised alternative to DIY kits",
      "Healthy teeth free from cavities",
    ],
    steps: [
      {
        title: "Shade Check",
        description: "Record current shade and enamel health.",
      },
      {
        title: "Prep Clean",
        description: "Clear surface plaque for even results.",
      },
      {
        title: "Brightening",
        description: "Gums shielded; whitening gel applied.",
      },
      {
        title: "Aftercare",
        description: "Tips to maintain your brighter shade.",
      },
    ],
    visitNote:
      "Results vary by tooth shade; crowns and fillings do not lighten.",
    videoTitle: "Teeth Whitening Guide",
    relatedSlugs: ["scaling-and-polishing", "veneers-smile-designing", "orthodontic-treatment"],
  },
  {
    slug: "orthodontic-treatment",
    title: "Orthodontic Treatment",
    shortTitle: "Braces & Aligners",
    category: "Alignment",
    summary: "Braces and clear aligners for balanced, straight smiles.",
    overview:
      "Gradually align crowded, spaced, or uneven teeth using braces or transparent aligners planned around your bite and daily routine.",
    image: "/images/service-orthodontics.jpg",
    idealFor: [
      "Crowded or overlapping teeth",
      "Noticeable gaps between teeth",
      "Overbite, underbite, or crossbite",
      "Teens and adults seeking alignment",
    ],
    steps: [
      {
        title: "Assessment",
        description: "Exam, bite review, and scan or photos.",
      },
      {
        title: "Plan Options",
        description: "Compare braces and clear aligners.",
      },
      {
        title: "Active Care",
        description: "Periodic visits to guide tooth movement.",
      },
      {
        title: "Retainers",
        description: "Keep your new smile steady long-term.",
      },
    ],
    visitNote: "Duration and option choice are confirmed after assessment.",
    videoTitle: "Braces vs. Clear Aligners",
    relatedSlugs: ["scaling-and-polishing", "teeth-whitening", "veneers-smile-designing"],
  },
  {
    slug: "crown-and-bridge",
    title: "Crown & Bridge",
    shortTitle: "Crown & Bridge",
    category: "Restorative",
    summary: "Custom tooth-coloured caps to protect and restore teeth.",
    overview:
      "Crowns strengthen weakened or root-canal-treated teeth, while bridges span gaps neatly for natural looks and comfortable chewing.",
    image: "/images/ba-crowns.jpg",
    idealFor: [
      "Protecting a tooth after RCT",
      "Cracked, worn, or heavily filled teeth",
      "Fixed replacement for missing gaps",
      "Restoring balanced tooth shape",
    ],
    steps: [
      {
        title: "Material Choice",
        description: "Review durable, tooth-coloured options.",
      },
      {
        title: "Impressions",
        description: "Conservative shaping & precise scan.",
      },
      {
        title: "Temporary Cap",
        description: "Protects tooth while lab crafts final piece.",
      },
      {
        title: "Final Fit",
        description: "Check shade, comfort, and bite.",
      },
    ],
    visitNote: "Material choices and fit timeline are discussed in person.",
    videoTitle: "How Crowns & Bridges Work",
    relatedSlugs: ["root-canal-treatment", "dental-implants", "veneers-smile-designing"],
  },
  {
    slug: "veneers-smile-designing",
    title: "Veneers & Smile Designing",
    shortTitle: "Smile Designing",
    category: "Cosmetic",
    summary: "Subtle cosmetic refinements tailored to your natural smile.",
    overview:
      "Thoughtfully planned veneers or conservative bonding improve chips, spacing, and uneven shapes while preserving natural facial balance.",
    image: "/images/service-veneers.jpg",
    idealFor: [
      "Chipped or uneven front teeth",
      "Small visible gaps",
      "Stubborn discolouration",
      "Natural smile refresh",
    ],
    steps: [
      {
        title: "Consultation",
        description: "Align on goals, shade, and proportions.",
      },
      {
        title: "Smile Preview",
        description: "Map shape direction before proceeding.",
      },
      {
        title: "Preparation",
        description: "Conservative prep and lab impressions.",
      },
      {
        title: "Bonding",
        description: "Precise placement and smooth polish.",
      },
    ],
    visitNote: "Every smile plan is customized after an in-clinic exam.",
    videoTitle: "Smile Designing Walkthrough",
    relatedSlugs: ["teeth-whitening", "orthodontic-treatment", "crown-and-bridge"],
  },
  {
    slug: "surgical-extraction",
    title: "Surgical Extraction",
    shortTitle: "Extraction",
    category: "Oral Surgery",
    summary: "Careful wisdom tooth and damaged tooth removal.",
    overview:
      "Impacted wisdom teeth or non-restorable teeth are removed gently under thorough local numbing with clear recovery instructions.",
    image: "/images/service-extraction.jpg",
    idealFor: [
      "Painful or impacted wisdom teeth",
      "Fractured teeth below the gumline",
      "Non-restorable damaged teeth",
      "Pressure around back molars",
    ],
    steps: [
      {
        title: "X-Ray Plan",
        description: "Map root position safely before starting.",
      },
      {
        title: "Local Numbing",
        description: "Full numbing for a calm, steady visit.",
      },
      {
        title: "Careful Removal",
        description: "Protecting surrounding gum and bone.",
      },
      {
        title: "Aftercare",
        description: "Simple diet and recovery guidance.",
      },
    ],
    visitNote: "Recovery guidance is tailored to each extraction case.",
    videoTitle: "Wisdom Tooth Removal Guide",
    relatedSlugs: ["dental-implants", "root-canal-treatment", "crown-and-bridge"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRelatedServices(service: ServiceItem): ServiceItem[] {
  return service.relatedSlugs
    .map((slug) => SERVICES.find((item) => item.slug === slug))
    .filter((item): item is ServiceItem => Boolean(item));
}
