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
  idealFor: string[];
  steps: ProcedureStep[];
  visitNote: string;
  videoTitle: string;
  relatedSlugs: string[];
  icon:
    | "activity"
    | "anchor"
    | "sparkles"
    | "sun"
    | "smile"
    | "shield"
    | "layers"
    | "scissors";
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    category: "Restorative Care",
    summary:
      "Tooth-saving care to gently clear internal infection, relieve discomfort, and preserve your natural tooth structure.",
    overview:
      "When deep decay or a crack reaches the inner pulp of a tooth, a root canal removes the affected tissue, cleans the inside carefully, and seals the tooth to prevent future problems. Your dentist will explain every step and answer questions before beginning.",
    idealFor: [
      "Persistent toothache or sensitivity to hot and cold",
      "Deep cavities affecting the inner nerve of a tooth",
      "Swelling or tenderness near the gums of a specific tooth",
      "Chipped or injured teeth requiring internal evaluation",
    ],
    steps: [
      {
        title: "Clinical Exam & X-Ray",
        description:
          "The dentist examines the tooth and reviews an X-ray to assess root shape and the extent of decay.",
      },
      {
        title: "Local Numbing & Isolation",
        description:
          "The area around the tooth is numbed carefully so you stay comfortable throughout the appointment.",
      },
      {
        title: "Gentle Cleaning & Shaping",
        description:
          "Affected inner tissue is cleared, and the root canals are cleaned, disinfected, and prepared.",
      },
      {
        title: "Sealing & Restoration Plan",
        description:
          "The canals are sealed and a filling is placed. A protective crown may be advised afterward based on tooth strength.",
      },
    ],
    visitNote:
      "Number of visits and whether a crown is recommended depend on your clinical exam. Treatment plan is confirmed in person.",
    videoTitle: "What to expect during a Root Canal visit",
    relatedSlugs: ["crown-and-bridge", "scaling-and-polishing", "surgical-extraction"],
    icon: "activity",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    category: "Tooth Replacement",
    summary:
      "Fixed, natural-looking replacement options for missing teeth designed to support comfortable chewing and daily confidence.",
    overview:
      "A dental implant replaces the root of a missing tooth with a small biocompatible post placed into the jawbone, supporting a custom crown once healed. Consultation includes a thorough review of bone support and overall oral health.",
    idealFor: [
      "One or more missing teeth affecting chewing or speech",
      "Patients looking for a fixed alternative to removable dentures",
      "Preserving alignment of neighbouring teeth next to a gap",
      "Replacing a non-restorable tooth after evaluation",
    ],
    steps: [
      {
        title: "Consultation & Imaging",
        description:
          "Evaluation of gum health, bone volume, and bite alignment to confirm suitability and map placement.",
      },
      {
        title: "Implant Placement",
        description:
          "Under local anaesthesia, the titanium implant post is carefully positioned inside the jawbone.",
      },
      {
        title: "Healing Period",
        description:
          "The bone gradually bonds with the implant over the healing phase while follow-up checks monitor progress.",
      },
      {
        title: "Custom Crown Fitting",
        description:
          "Once ready, a shade-matched crown is attached to restore natural appearance and chewing comfort.",
      },
    ],
    visitNote:
      "Implant timelines vary by individual bone health and healing response. Detailed plan and options are shared after examination.",
    videoTitle: "Dental Implants explained step by step",
    relatedSlugs: ["crown-and-bridge", "surgical-extraction", "veneers-smile-designing"],
    icon: "anchor",
  },
  {
    slug: "scaling-and-polishing",
    title: "Scaling & Polishing",
    shortTitle: "Scaling & Polishing",
    category: "Preventive Care",
    summary:
      "Routine professional cleaning to remove plaque, tartar buildup, and surface stains for healthier gums and fresher breath.",
    overview:
      "Even with regular brushing, hardened tartar can collect along the gumline and between teeth. Scaling gently clears these deposits, followed by polishing to smooth the enamel surface and help keep gums healthy.",
    idealFor: [
      "Visible tartar buildup or yellowing along the gumline",
      "Bleeding gums while brushing or flossing",
      "Persistent bad breath despite daily brushing",
      "Routine 6-month preventive dental check-ups",
    ],
    steps: [
      {
        title: "Oral & Gum Check",
        description:
          "The dentist checks your teeth and gums to note plaque buildup, sensitivity areas, or signs of gum inflammation.",
      },
      {
        title: "Ultrasonic Scaling",
        description:
          "Gentle vibrations and water loosen and clear hardened tartar from tooth surfaces and along the gumline.",
      },
      {
        title: "Smooth Polishing",
        description:
          "Teeth are lightly polished to lift minor surface stains and leave enamel feeling clean and smooth.",
      },
      {
        title: "Home-Care Guidance",
        description:
          "Practical brushing and interdental care tips tailored to your teeth to keep buildup away longer.",
      },
    ],
    visitNote:
      "Most routine cleanings are completed in a single appointment. Recommended frequency is discussed during your visit.",
    videoTitle: "Inside a routine Scaling & Polishing session",
    relatedSlugs: ["teeth-whitening", "root-canal-treatment", "veneers-smile-designing"],
    icon: "sparkles",
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    shortTitle: "Teeth Whitening",
    category: "Cosmetic Dentistry",
    summary:
      "Supervised teeth brightening designed to reduce everyday staining from coffee, tea, or lifestyle habits safely.",
    overview:
      "Professional teeth whitening uses dentist-supervised brightening agents while protecting your gums and sensitive areas. Before whitening, your dentist checks enamel health and existing fillings so expectations stay realistic and comfortable.",
    idealFor: [
      "Tea, coffee, or food-related tooth discolouration",
      "Preparing for weddings, interviews, or family occasions",
      "Patients wanting supervised brightening rather than harsh DIY kits",
      "Healthy teeth that are generally free from untreated cavities",
    ],
    steps: [
      {
        title: "Shade & Enamel Check",
        description:
          "Your current tooth shade is recorded, and teeth are checked to confirm they are healthy for whitening.",
      },
      {
        title: "Pre-Cleaning if Needed",
        description:
          "Removing surface plaque beforehand helps the whitening gel work evenly across tooth surfaces.",
      },
      {
        title: "Gum Protection & Application",
        description:
          "A protective barrier shields the gums while dentist-supervised whitening gel is carefully applied.",
      },
      {
        title: "Aftercare Instructions",
        description:
          "Simple guidance on managing mild temporary sensitivity and maintaining your brighter shade.",
      },
    ],
    visitNote:
      "Results vary by tooth structure and stain type. Existing crowns or fillings do not change colour with whitening gel.",
    videoTitle: "Safe, dentist-supervised Teeth Whitening",
    relatedSlugs: ["scaling-and-polishing", "veneers-smile-designing", "orthodontic-treatment"],
    icon: "sun",
  },
  {
    slug: "orthodontic-treatment",
    title: "Orthodontic Treatment",
    shortTitle: "Braces & Aligners",
    category: "Alignment & Bite",
    summary:
      "Guided teeth straightening with traditional braces or clear aligners to improve alignment, spacing, and bite comfort.",
    overview:
      "Orthodontic care gradually moves crowded, spaced, or misaligned teeth into healthier positions. Well-aligned teeth are easier to clean daily and help balance chewing pressure across your jaw.",
    idealFor: [
      "Crowded, overlapping, or rotated teeth",
      "Noticeable gaps between front or side teeth",
      "Bite concerns such as overbite, underbite, or crossbite",
      "Teens and adults seeking structured alignment options",
    ],
    steps: [
      {
        title: "Alignment Assessment",
        description:
          "Clinical exam, bite review, and photos or scans to map tooth movement and discuss suitable options.",
      },
      {
        title: "Treatment Planning",
        description:
          "Comparing braces and clear aligners based on your goals, daily routine, and follow-up preferences.",
      },
      {
        title: "Placement & Routine Check-Ins",
        description:
          "Starting the appliance with periodic clinic visits to adjust or progress smoothly on schedule.",
      },
      {
        title: "Retainers for Lasting Results",
        description:
          "Custom retainers help maintain your new tooth positions after active alignment is complete.",
      },
    ],
    visitNote:
      "Treatment duration and appliance recommendations are confirmed after an in-clinic orthodontic evaluation.",
    videoTitle: "Braces vs. Clear Aligners — Quick Guide",
    relatedSlugs: ["scaling-and-polishing", "teeth-whitening", "veneers-smile-designing"],
    icon: "smile",
  },
  {
    slug: "crown-and-bridge",
    title: "Crown & Bridge",
    shortTitle: "Crown & Bridge",
    category: "Restorative Care",
    summary:
      "Custom tooth-coloured caps and fixed bridges that protect weakened teeth and restore gaps for confident chewing.",
    overview:
      "A dental crown covers and reinforces a tooth weakened by deep decay, cracks, or a root canal. A bridge spans the space left by one or more missing teeth, anchored cleanly by neighbouring teeth or implants.",
    idealFor: [
      "Protecting a tooth after root canal treatment",
      "Restoring heavily filled, cracked, or worn teeth",
      "Replacing a missing tooth with a fixed, natural-looking bridge",
      "Improving shape and balance of damaged teeth",
    ],
    steps: [
      {
        title: "Tooth Evaluation & Material Choice",
        description:
          "Checking tooth strength and discussing suitable crown or bridge materials to match your smile.",
      },
      {
        title: "Gentle Preparation & Impressions",
        description:
          "The tooth is shaped conservatively, and accurate impressions or scans are taken for the lab.",
      },
      {
        title: "Temporary Protection",
        description:
          "A temporary cover keeps the prepared tooth comfortable while your custom restoration is crafted.",
      },
      {
        title: "Final Fit & Bite Check",
        description:
          "Your crown or bridge is checked for shade, fit, and comfortable biting before being cemented.",
      },
    ],
    visitNote:
      "Material options and exact fit timelines are discussed during your consultation at the clinic.",
    videoTitle: "How Crowns & Bridges protect your smile",
    relatedSlugs: ["root-canal-treatment", "dental-implants", "veneers-smile-designing"],
    icon: "shield",
  },
  {
    slug: "veneers-smile-designing",
    title: "Veneers & Smile Designing",
    shortTitle: "Veneers & Smile Design",
    category: "Cosmetic Dentistry",
    summary:
      "Thoughtfully planned cosmetic refinements for chipped, uneven, or discoloured teeth tailored to natural facial proportions.",
    overview:
      "Smile designing looks at tooth shape, shade, symmetry, and gum balance together. Thin veneers or conservative bonding may be combined to address chips, gaps, or stubborn stains while aiming for a natural look.",
    idealFor: [
      "Chipped, worn, or uneven front teeth",
      "Small gaps between visible teeth",
      "Stubborn stains that do not respond to routine whitening",
      "Patients seeking a balanced, natural smile refresh",
    ],
    steps: [
      {
        title: "Smile Consultation",
        description:
          "Discussing what you would like to improve and evaluating enamel, bite, and gum health.",
      },
      {
        title: "Planning & Preview",
        description:
          "Mapping tooth proportions and shades so you can review the planned direction before proceeding.",
      },
      {
        title: "Conservative Preparation",
        description:
          "Minimal preparation where needed, followed by precise impressions for custom veneer fabrication.",
      },
      {
        title: "Careful Bonding & Polish",
        description:
          "Each veneer is positioned, checked in natural light, bonded securely, and polished smoothly.",
      },
    ],
    visitNote:
      "Because cosmetic planning is highly individual, suitability and options are shared during an in-person smile consultation.",
    videoTitle: "Veneers & Smile Designing consultation guide",
    relatedSlugs: ["teeth-whitening", "orthodontic-treatment", "crown-and-bridge"],
    icon: "layers",
  },
  {
    slug: "surgical-extraction",
    title: "Surgical Extraction",
    shortTitle: "Surgical Extraction",
    category: "Oral Surgery",
    summary:
      "Careful removal of impacted wisdom teeth or damaged teeth that cannot be restored, with calm recovery guidance.",
    overview:
      "When a tooth is severely broken, impacted beneath the gumline, or causing repeated discomfort, a planned extraction helps protect surrounding teeth and gums. The procedure is performed with local numbing and clear aftercare instructions.",
    idealFor: [
      "Impacted or painful wisdom teeth",
      "Severely fractured teeth below the gumline",
      "Teeth beyond conservative restorative repair",
      "Persistent swelling or pressure around a back molar",
    ],
    steps: [
      {
        title: "X-Ray & Surgical Planning",
        description:
          "Reviewing root position and nearby structures to plan the safest, gentlest approach.",
      },
      {
        title: "Thorough Local Anaesthesia",
        description:
          "The area is numbed completely before work begins; your dentist checks comfort throughout.",
      },
      {
        title: "Controlled Removal",
        description:
          "The tooth is removed carefully while protecting surrounding gum and bone tissue.",
      },
      {
        title: "Recovery & Follow-Up",
        description:
          "You receive simple written guidance on eating, oral hygiene, and follow-up checks as needed.",
      },
    ],
    visitNote:
      "Your dentist will explain recovery expectations and any follow-up check needed after your evaluation.",
    videoTitle: "Preparing for a Wisdom Tooth or Extraction visit",
    relatedSlugs: ["dental-implants", "root-canal-treatment", "crown-and-bridge"],
    icon: "scissors",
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
