export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  group: "Restorative & Implants" | "Cosmetic & Alignment" | "Preventive & Surgery";
  summary: string;
  explanation: string;
  image: string;
  beforeAfterImage: string;
  beforeAfterLabel: string;
}

export const SERVICE_GROUPS: ServiceItem["group"][] = [
  "Restorative & Implants",
  "Cosmetic & Alignment",
  "Preventive & Surgery",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "fixed-dentures",
    title: "Fixed Dentures",
    shortTitle: "Fixed Dentures",
    group: "Restorative & Implants",
    summary: "Secure, non-removable full-arch teeth replacement.",
    explanation:
      "Fixed dentures replace multiple or all missing teeth using stable implants or anchor supports so they stay firmly in place. They help patients chew everyday foods comfortably and speak naturally without worrying about slipping plates. Your dentist evaluates jawbone support first and recommends the best fixed option for your smile.",
    image: "/images/ba-crowns.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Fixed Restoration Preview",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    group: "Restorative & Implants",
    summary: "Permanent tooth roots supporting natural-looking crowns.",
    explanation:
      "A dental implant replaces a missing tooth root with a small titanium post placed gently into the jawbone. Once healed, a custom tooth-coloured crown is attached to look, feel, and function like a natural tooth. Implants are ideal for replacing single or multiple missing teeth without grinding down healthy neighbours.",
    image: "/images/clinic-reception.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Restorative Smile Preview",
  },
  {
    slug: "smile-designing",
    title: "Smile Designing",
    shortTitle: "Smile Designing",
    group: "Cosmetic & Alignment",
    summary: "Custom cosmetic planning for balanced, natural smiles.",
    explanation:
      "Smile designing looks at your tooth shape, shade, spacing, and gum line together to plan natural-looking improvements. Depending on your goals, it may combine whitening, bonding, veneers, or alignment. Every plan starts with a calm conversation so results suit your face and feel effortless.",
    image: "/images/service-veneers.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Smile Designing Preview",
  },
  {
    slug: "zirconia-crown-and-bridges",
    title: "Zirconia Crown & Bridges",
    shortTitle: "Zirconia Crowns",
    group: "Restorative & Implants",
    summary: "Strong, metal-free tooth caps matched to your shade.",
    explanation:
      "Zirconia crowns and bridges are durable, tooth-coloured restorations designed to protect weakened or root-canal-treated teeth and close missing tooth gaps. Because they are metal-free, they blend smoothly with natural teeth without dark lines near the gums. Your dentist checks your bite and shade closely for a comfortable fit.",
    image: "/images/ba-crowns.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Crown & Bridge Preview",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    group: "Restorative & Implants",
    summary: "Gentle care to save infected teeth and stop pain.",
    explanation:
      "When deep decay or a crack reaches the nerve inside a tooth, a root canal gently clears the affected tissue, cleans the inside, and seals it cleanly. Performed under thorough local numbing, the goal is to relieve discomfort while keeping your natural tooth. A protective crown may be advised afterward to strengthen chewing.",
    image: "/images/service-extraction.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Tooth Restoration Preview",
  },
  {
    slug: "teeth-whitening-scaling-and-polishing",
    title: "Teeth Whitening Scaling & Polishing",
    shortTitle: "Whitening & Cleaning",
    group: "Cosmetic & Alignment",
    summary: "Combined deep cleaning and brightening refresh.",
    explanation:
      "This popular combination first removes plaque, tartar, and rough surface buildup with gentle scaling and polishing, then follows with dentist-supervised teeth brightening. Clearing deposits beforehand helps whitening gel work evenly for a fresher, brighter smile. It is a great choice before special events or routine smile refreshes.",
    image: "/images/service-whitening.jpg",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Whitening Transformation Preview",
  },
  {
    slug: "aligners",
    title: "Aligners",
    shortTitle: "Clear Aligners",
    group: "Cosmetic & Alignment",
    summary: "Removable, nearly invisible trays to straighten teeth.",
    explanation:
      "Clear aligners are custom transparent trays that gradually shift crowded, spaced, or uneven teeth into better alignment. Because they are removable, you can eat comfortably and brush normally throughout treatment. After a quick exam and bite check, your dentist maps out whether aligners fit your alignment goals.",
    image: "/images/service-orthodontics.jpg",
    beforeAfterImage: "/images/results/aligners-ba.jpg",
    beforeAfterLabel: "Clear Aligners Preview",
  },
  {
    slug: "cavity-filling",
    title: "Cavity Filling",
    shortTitle: "Cavity Filling",
    group: "Preventive & Surgery",
    summary: "Tooth-coloured fillings to repair decay early.",
    explanation:
      "A cavity filling gently removes tooth decay and seals the cleaned space with a natural-looking composite material. Treating small cavities early stops discomfort and helps prevent deeper nerve issues down the road. Most simple fillings are completed smoothly in a single clinic visit.",
    image: "/images/service-scaling.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Restoration Preview",
  },
  {
    slug: "dental-jewellery",
    title: "Dental Jewellery",
    shortTitle: "Dental Jewellery",
    group: "Cosmetic & Alignment",
    summary: "Safe, non-invasive tooth gem accent for extra sparkle.",
    explanation:
      "Dental jewellery involves placing a tiny, smooth decorative gem onto the front surface of a tooth using safe dental bonding. The tooth enamel is not drilled or damaged, and the gem can be removed easily whenever you choose. It is a quick cosmetic touch performed cleanly in one short appointment.",
    image: "/images/clinic-smile.jpg",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Cosmetic Smile Preview",
  },
  {
    slug: "dentures",
    title: "Dentures",
    shortTitle: "Dentures",
    group: "Restorative & Implants",
    summary: "Custom removable dentures for comfortable daily chewing.",
    explanation:
      "Partial and complete dentures are custom-crafted to replace missing teeth, restore facial fullness, and make everyday eating and speaking easier. Modern materials feel lighter and look far more natural than older designs. Your dentist ensures careful measurements and adjustments for a comfortable everyday fit.",
    image: "/images/ba-crowns.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Denture Smile Preview",
  },
  {
    slug: "veneers",
    title: "Veneers",
    shortTitle: "Veneers",
    group: "Cosmetic & Alignment",
    summary: "Ultra-thin shells to refresh chipped or uneven teeth.",
    explanation:
      "Dental veneers are thin, custom tooth-coloured shells bonded to the front of visible teeth to mask chips, small gaps, worn edges, or stubborn stains. Planning focuses on natural proportions and translucency so your smile looks bright yet believable. Your dentist reviews enamel health first to suggest the most conservative option.",
    image: "/images/service-veneers.jpg",
    beforeAfterImage: "/images/results/veneers-ba.jpg",
    beforeAfterLabel: "Veneers Transformation Preview",
  },
  {
    slug: "ortho-treatment",
    title: "Ortho Treatment",
    shortTitle: "Ortho Treatment",
    group: "Cosmetic & Alignment",
    summary: "Braces and bite correction for teens and adults.",
    explanation:
      "Orthodontic treatment uses metal, ceramic, or clear aligner systems to straighten crowded teeth, close gaps, and balance bite pressure. Well-aligned teeth are easier to brush and keep healthy over a lifetime. Your dentist explains suitable appliance choices and expected visit rhythm at your consultation.",
    image: "/images/service-orthodontics.jpg",
    beforeAfterImage: "/images/results/aligners-ba.jpg",
    beforeAfterLabel: "Alignment Transformation Preview",
  },
  {
    slug: "tooth-extraction",
    title: "Tooth Extraction",
    shortTitle: "Tooth Extraction",
    group: "Preventive & Surgery",
    summary: "Gentle removal of severely damaged teeth.",
    explanation:
      "When a tooth is too broken, loose, or affected by decay to be saved safely, a gentle extraction protects surrounding teeth and gums from further trouble. Thorough local numbing keeps the appointment calm and steady. Before you leave, the clinic shares clear, simple instructions for smooth recovery.",
    image: "/images/service-extraction.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Care Outcome Preview",
  },
  {
    slug: "ultrasonic-scaling",
    title: "Ultrasonic Scaling",
    shortTitle: "Ultrasonic Scaling",
    group: "Preventive & Surgery",
    summary: "Comfortable tartar and plaque cleaning along the gums.",
    explanation:
      "Ultrasonic scaling uses gentle water spray and fine vibrations to loosen hardened tartar and stains that daily brushing cannot remove. It helps reduce gum bleeding, freshens breath, and keeps your gums healthier over time. Most routine sessions are quick, comfortable, and completed in a single visit.",
    image: "/images/service-scaling.jpg",
    beforeAfterImage: "/images/results/whitening-ba.jpg",
    beforeAfterLabel: "Clean Smile Preview",
  },
  {
    slug: "wisdom-tooth-removal",
    title: "Wisdom Tooth Removal",
    shortTitle: "Wisdom Tooth",
    group: "Preventive & Surgery",
    summary: "Planned care for painful or impacted back molars.",
    explanation:
      "Wisdom teeth that grow at an angle or stay trapped under the gums can cause soreness, swelling, or pressure on neighbouring teeth. After reviewing an X-ray, your dentist removes the tooth carefully under local anaesthesia. Simple written aftercare helps keep healing calm and comfortable.",
    image: "/images/service-extraction.jpg",
    beforeAfterImage: "/images/results/rct-restore-ba.jpg",
    beforeAfterLabel: "Clinical Care Preview",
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
