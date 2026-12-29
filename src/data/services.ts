export interface RoadmapStep {
  title: string;
  note: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  group:
    | "Restorative & Implants"
    | "Cosmetic & Alignment"
    | "General Care & Surgery";
  summary: string;
  explanation: string;
  image: string;
  beforeAfterImage: string;
  beforeAfterLabel: string;
  roadmap: [RoadmapStep, RoadmapStep, RoadmapStep, RoadmapStep];
}

export const SERVICE_GROUPS: ServiceItem["group"][] = [
  "Restorative & Implants",
  "Cosmetic & Alignment",
  "General Care & Surgery",
];

export const SERVICES: ServiceItem[] = [
  // Column 1 — Restorative & Implants (5)
  {
    slug: "fixed-dentures",
    title: "Fixed Dentures",
    shortTitle: "Fixed Dentures",
    group: "Restorative & Implants",
    summary: "Secure, non-removable full-arch teeth replacement.",
    explanation:
      "Fixed dentures replace multiple or all missing teeth using stable implants or anchor supports so they stay firmly in place. They help patients chew everyday foods comfortably and speak naturally without worrying about slipping plates. Your dentist evaluates jawbone support first and recommends the best fixed option for your smile.",
    image: "/images/services/fixed-dentures.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Fixed Restoration Preview",
    roadmap: [
      { title: "Oral Exam & 3D Scan", note: "Check gums, bone, and arch alignment." },
      { title: "Implant / Anchor Placement", note: "Stable supports placed under numbing." },
      { title: "Bite & Shade Trial", note: "Test comfort, speech, and natural look." },
      { title: "Permanent Full-Arch Fixing", note: "Final bridge secured cleanly in place." },
    ],
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    group: "Restorative & Implants",
    summary: "Permanent tooth roots supporting natural-looking crowns.",
    explanation:
      "A dental implant replaces a missing tooth root with a small titanium post placed gently into the jawbone. Once healed, a custom tooth-coloured crown is attached to look, feel, and function like a natural tooth. Implants are ideal for replacing single or multiple missing teeth without grinding down healthy neighbours.",
    image: "/images/services/dental-implants.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Restorative Smile Preview",
    roadmap: [
      { title: "X-Ray & Bone Check", note: "Assess jawbone volume and suitability." },
      { title: "Painless Implant Placement", note: "Gentle placement under local anaesthesia." },
      { title: "Bone Healing Phase", note: "Post bonds securely over healing visits." },
      { title: "Custom Crown Fitting", note: "Shade-matched tooth crown attached." },
    ],
  },
  {
    slug: "zirconia-crown-and-bridges",
    title: "Zirconia Crown & Bridges",
    shortTitle: "Zirconia Crowns",
    group: "Restorative & Implants",
    summary: "Strong, metal-free tooth caps matched to your shade.",
    explanation:
      "Zirconia crowns and bridges are durable, tooth-coloured restorations designed to protect weakened or root-canal-treated teeth and close missing tooth gaps. Because they are metal-free, they blend smoothly with natural teeth without dark lines near the gums. Your dentist checks your bite and shade closely for a comfortable fit.",
    image: "/images/services/zirconia-crown-and-bridges.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Crown & Bridge Preview",
    roadmap: [
      { title: "Tooth Shaping & Shade Match", note: "Conservative prep and natural shade pick." },
      { title: "Precision Scan / Impression", note: "Exact measurements sent to the lab." },
      { title: "Temporary Cap", note: "Keeps your tooth protected in between." },
      { title: "Permanent Zirconia Bonding", note: "Final fit checked and securely bonded." },
    ],
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    group: "Restorative & Implants",
    summary: "Gentle care to save infected teeth and stop pain.",
    explanation:
      "When deep decay or a crack reaches the nerve inside a tooth, a root canal gently clears the affected tissue, cleans the inside, and seals it cleanly. Performed under thorough local numbing, the goal is to relieve discomfort while keeping your natural tooth. A protective crown may be advised afterward to strengthen chewing.",
    image: "/images/services/root-canal-treatment.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Tooth Restoration Preview",
    roadmap: [
      { title: "Digital X-Ray & Numbing", note: "Locate decay and numb thoroughly." },
      { title: "Infected Pulp Removal", note: "Gently clear damaged nerve tissue." },
      { title: "Canal Cleaning & Sealing", note: "Disinfect and seal roots cleanly." },
      { title: "Filling & Protective Crown", note: "Restore strength for comfortable chewing." },
    ],
  },
  {
    slug: "dentures",
    title: "Dentures",
    shortTitle: "Dentures",
    group: "Restorative & Implants",
    summary: "Custom removable dentures for comfortable daily chewing.",
    explanation:
      "Partial and complete dentures are custom-crafted to replace missing teeth, restore facial fullness, and make everyday eating and speaking easier. Modern materials feel lighter and look far more natural than older designs. Your dentist ensures careful measurements and adjustments for a comfortable everyday fit.",
    image: "/images/services/dentures.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Denture Smile Preview",
    roadmap: [
      { title: "Jaw Exam & Measurements", note: "Detailed impressions of gums and bite." },
      { title: "Wax Try-In & Fit Check", note: "Preview alignment and natural appearance." },
      { title: "Lab Fabrication", note: "Custom lightweight plate crafted." },
      { title: "Final Fitting & Bite Adjustment", note: "Fine-tuned for daily chewing comfort." },
    ],
  },

  // Column 2 — Cosmetic & Alignment (6)
  {
    slug: "smile-designing",
    title: "Smile Designing",
    shortTitle: "Smile Designing",
    group: "Cosmetic & Alignment",
    summary: "Custom cosmetic planning for balanced, natural smiles.",
    explanation:
      "Smile designing looks at your tooth shape, shade, spacing, and gum line together to plan natural-looking improvements. Depending on your goals, it may combine whitening, bonding, veneers, or alignment. Every plan starts with a calm conversation so results suit your face and feel effortless.",
    image: "/images/services/smile-designing.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Smile Designing Preview",
    roadmap: [
      { title: "Smile Photo & Face Analysis", note: "Review proportions and smile goals." },
      { title: "Digital Preview & Plan", note: "Align on shade, shape, and steps." },
      { title: "Tailored Cosmetic Work", note: "Execute chosen treatments conservatively." },
      { title: "Final Polish & Reveal", note: "Smooth finish and natural light check." },
    ],
  },
  {
    slug: "teeth-whitening-scaling-and-polishing",
    title: "Teeth Whitening Scaling & Polishing",
    shortTitle: "Whitening & Cleaning",
    group: "Cosmetic & Alignment",
    summary: "Combined deep cleaning and brightening refresh.",
    explanation:
      "This popular combination first removes plaque, tartar, and rough surface buildup with gentle scaling and polishing, then follows with dentist-supervised teeth brightening. Clearing deposits beforehand helps whitening gel work evenly for a fresher, brighter smile. It is a great choice before special events or routine smile refreshes.",
    image: "/images/services/teeth-whitening-scaling-and-polishing.jpg",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Whitening Transformation Preview",
    roadmap: [
      { title: "Shade Check & Plaque Removal", note: "Record baseline shade and clean tartar." },
      { title: "Gum Shield Protection", note: "Carefully cover sensitive gum edges." },
      { title: "Clinical Whitening Gel", note: "Dentist-supervised brightening session." },
      { title: "Final Enamel Polish", note: "Smooth gloss and aftercare guidance." },
    ],
  },
  {
    slug: "aligners",
    title: "Aligners",
    shortTitle: "Clear Aligners",
    group: "Cosmetic & Alignment",
    summary: "Removable, nearly invisible trays to straighten teeth.",
    explanation:
      "Clear aligners are custom transparent trays that gradually shift crowded, spaced, or uneven teeth into better alignment. Because they are removable, you can eat comfortably and brush normally throughout treatment. After a quick exam and bite check, your dentist maps out whether aligners fit your alignment goals.",
    image: "/images/services/aligners.jpg",
    beforeAfterImage: "/images/results/aligners-ba.jpg",
    beforeAfterLabel: "Clear Aligners Preview",
    roadmap: [
      { title: "3D Digital Teeth Scan", note: "Quick comfortable scan of your bite." },
      { title: "Custom Aligner Plan", note: "Map gentle step-by-step movements." },
      { title: "Wear & Swap Trays (1–2 Weeks)", note: "Progress smoothly at home with check-ins." },
      { title: "Retainers for Lasting Alignment", note: "Keep teeth steady long-term." },
    ],
  },
  {
    slug: "dental-jewellery",
    title: "Dental Jewellery",
    shortTitle: "Dental Jewellery",
    group: "Cosmetic & Alignment",
    summary: "Safe, non-invasive tooth gem accent for extra sparkle.",
    explanation:
      "Dental jewellery involves placing a tiny, smooth decorative gem onto the front surface of a tooth using safe dental bonding. The tooth enamel is not drilled or damaged, and the gem can be removed easily whenever you choose. It is a quick cosmetic touch performed cleanly in one short appointment.",
    image: "/images/services/dental-jewellery.jpg",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Cosmetic Smile Preview",
    roadmap: [
      { title: "Tooth Surface Cleaning", note: "Polish the exact spot gently." },
      { title: "Gentle Enamel Prep (No Drilling)", note: "Non-invasive conditioning only." },
      { title: "Precision Gem Bonding", note: "Place chosen crystal securely." },
      { title: "Instant UV Light Curing", note: "Sets cleanly in seconds." },
    ],
  },
  {
    slug: "veneers",
    title: "Veneers",
    shortTitle: "Veneers",
    group: "Cosmetic & Alignment",
    summary: "Ultra-thin shells to refresh chipped or uneven teeth.",
    explanation:
      "Dental veneers are thin, custom tooth-coloured shells bonded to the front of visible teeth to mask chips, small gaps, worn edges, or stubborn stains. Planning focuses on natural proportions and translucency so your smile looks bright yet believable. Your dentist reviews enamel health first to suggest the most conservative option.",
    image: "/images/services/veneers.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Veneers Transformation Preview",
    roadmap: [
      { title: "Smile & Shade Consultation", note: "Pick natural shape and tone." },
      { title: "Minimal Surface Prep", note: "Conservative enamel shaping." },
      { title: "Custom Porcelain/Composite Shell", note: "Tailored veneer crafted for your tooth." },
      { title: "Precision Bonding & Polish", note: "Check fit and bond smoothly." },
    ],
  },
  {
    slug: "ortho-treatment",
    title: "Ortho Treatment",
    shortTitle: "Ortho Treatment",
    group: "Cosmetic & Alignment",
    summary: "Braces and bite correction for teens and adults.",
    explanation:
      "Orthodontic treatment uses metal, ceramic, or clear aligner systems to straighten crowded teeth, close gaps, and balance bite pressure. Well-aligned teeth are easier to brush and keep healthy over a lifetime. Your dentist explains suitable appliance choices and expected visit rhythm at your consultation.",
    image: "/images/services/ortho-treatment.jpg",
    beforeAfterImage: "/images/results/aligners-ba.jpg",
    beforeAfterLabel: "Alignment Transformation Preview",
    roadmap: [
      { title: "Bite X-Ray & Assessment", note: "Check crowding, spacing, and jaw bite." },
      { title: "Braces Placement", note: "Comfortable fitting of brackets and wire." },
      { title: "Monthly Adjustment Visits", note: "Guide gradual tooth alignment." },
      { title: "Removal & Retainer Fit", note: "Maintain your balanced smile." },
    ],
  },

  // Column 3 — General Care & Surgery (4)
  {
    slug: "cavity-filling",
    title: "Cavity Filling",
    shortTitle: "Cavity Filling",
    group: "General Care & Surgery",
    summary: "Tooth-coloured fillings to repair decay early.",
    explanation:
      "A cavity filling gently removes tooth decay and seals the cleaned space with a natural-looking composite material. Treating small cavities early stops discomfort and helps prevent deeper nerve issues down the road. Most simple fillings are completed smoothly in a single clinic visit.",
    image: "/images/services/cavity-filling.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Restoration Preview",
    roadmap: [
      { title: "Decay Check & Gentle Numbing", note: "Inspect cavity depth comfortably." },
      { title: "Damaged Enamel Removal", note: "Clean out decayed portion precisely." },
      { title: "Tooth-Colored Resin Layering", note: "Match your natural tooth shade." },
      { title: "Light Cure & Smooth Polish", note: "Set firm and check bite feel." },
    ],
  },
  {
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    shortTitle: "Tooth Extraction",
    group: "General Care & Surgery",
    summary: "Gentle removal of severely damaged teeth.",
    explanation:
      "When a tooth is too broken, loose, or affected by decay to be saved safely, a gentle extraction protects surrounding teeth and gums from further trouble. Thorough local numbing keeps the appointment calm and steady. Before you leave, the clinic shares clear, simple instructions for smooth recovery.",
    image: "/images/services/tooth-extraction.webp",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Care Outcome Preview",
    roadmap: [
      { title: "X-Ray & Local Anesthesia", note: "Check roots and numb completely." },
      { title: "Gentle Tooth Loosening", note: "Carefully protect nearby tissue." },
      { title: "Socket Cleaning & Gauze", note: "Keep area clean for natural clotting." },
      { title: "Recovery & Aftercare Guide", note: "Simple diet and healing steps." },
    ],
  },
  {
    slug: "ultrasonic-scaling",
    title: "Ultrasonic Scaling",
    shortTitle: "Ultrasonic Scaling",
    group: "General Care & Surgery",
    summary: "Comfortable tartar and plaque cleaning along the gums.",
    explanation:
      "Ultrasonic scaling uses gentle water spray and fine vibrations to loosen hardened tartar and stains that daily brushing cannot remove. It helps reduce gum bleeding, freshens breath, and keeps your gums healthier over time. Most routine sessions are quick, comfortable, and completed in a single visit.",
    image: "/images/services/ultrasonic-scaling.webp",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Clean Smile Preview",
    roadmap: [
      { title: "Gum & Tartar Check", note: "Note buildup and sensitive spots." },
      { title: "Gentle Ultrasonic Vibration & Mist", note: "Loosen deposits comfortably." },
      { title: "Plaque & Stain Removal", note: "Clear along and between teeth." },
      { title: "Smooth Enamel Polishing", note: "Leaves teeth clean and fresh." },
    ],
  },
  {
    slug: "wisdom-tooth-removal",
    title: "Wisdom Tooth Removal",
    shortTitle: "Wisdom Tooth",
    group: "General Care & Surgery",
    summary: "Planned care for painful or impacted back molars.",
    explanation:
      "Wisdom teeth that grow at an angle or stay trapped under the gums can cause soreness, swelling, or pressure on neighbouring teeth. After reviewing an X-ray, your dentist removes the tooth carefully under local anaesthesia. Simple written aftercare helps keep healing calm and comfortable.",
    image: "/images/services/wisdom-tooth-removal.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Clinical Care Preview",
    roadmap: [
      { title: "Root-Angle X-Ray", note: "Map impacted molar position safely." },
      { title: "Thorough Local Numbing", note: "Keep the visit calm and comfortable." },
      { title: "Safe Impacted Tooth Removal", note: "Controlled, careful surgical extraction." },
      { title: "Stitches & Healing Check", note: "Clear recovery guide and follow-up." },
    ],
  },
];

export const FEATURED_HOME_SERVICES = SERVICES.filter((s) =>
  [
    "root-canal-treatment",
    "dental-implants",
    "smile-designing",
    "zirconia-crown-and-bridges",
    "teeth-whitening-scaling-and-polishing",
    "aligners",
    "veneers",
    "wisdom-tooth-removal",
  ].includes(s.slug)
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServicesByGroup(group: ServiceItem["group"]): ServiceItem[] {
  return SERVICES.filter((service) => service.group === group);
}
