export interface FaqItem {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: "What are the clinic timings?",
    answer:
      "Ekdant Dental Clinic is open all 7 days (Monday to Sunday) with morning hours from 9:00 AM to 2:00 PM and evening hours from 5:00 PM to 9:00 PM.",
  },
  {
    question: "How does WhatsApp booking work on this website?",
    answer:
      "Fill in your name, phone number, service needed, and preferred slot. Tapping Book via WhatsApp opens a pre-filled message ready for you to send. If WhatsApp does not open, you can copy the message or call the clinic directly.",
  },
  {
    question: "Do you share treatment costs before an examination?",
    answer:
      "Exact treatment plans and fees depend on your individual clinical examination and X-ray findings where needed. You can ask general questions during your consultation before deciding on any treatment.",
  },
  {
    question: "Where is Ekdant Dental Clinic located?",
    answer:
      "The clinic is located at SKIT College Rd, Shiv Officers Colony, Shiksha Vihar, Jagatpura, Jaipur 302017.",
  },
];

export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  "root-canal-treatment": [
    {
      question: "Is a root canal appointment painful?",
      answer:
        "Local numbing is used before the procedure begins so the area stays comfortable. Most patients feel gentle pressure rather than sharp pain, and your dentist checks in throughout.",
    },
    {
      question: "How many visits are usually needed?",
      answer:
        "Depending on the condition of the tooth and infection level, a root canal may take one or multiple visits. Your dentist will explain the expected schedule after checking the X-ray.",
    },
    {
      question: "Will I need a crown after a root canal?",
      answer:
        "Back teeth used for heavy chewing often benefit from a protective crown after a root canal to prevent cracking. Your dentist will advise based on how much natural tooth remains.",
    },
    {
      question: "Can I eat normally on the same day?",
      answer:
        "Wait until numbness wears off completely before eating so you do not bite your cheek or tongue. Stick to softer foods on the opposite side until the final restoration is placed.",
    },
  ],
  "dental-implants": [
    {
      question: "Am I a suitable candidate for a dental implant?",
      answer:
        "Suitability depends on gum health, jawbone support, and overall medical history. A clinical exam and imaging help your dentist confirm whether an implant is the right option for you.",
    },
    {
      question: "How long does the overall implant process take?",
      answer:
        "Because the jawbone needs time to bond securely around the implant post before placing the final crown, the process happens in stages over a few visits. Your exact timeline is shared during consultation.",
    },
    {
      question: "How do I care for a dental implant?",
      answer:
        "Daily brushing, cleaning between teeth, and routine dental check-ups help keep the surrounding gums and implant healthy over the long term.",
    },
    {
      question: "Are there alternatives to dental implants?",
      answer:
        "Yes, depending on your case, options such as a dental bridge or removable partial denture can be discussed during your consultation.",
    },
  ],
  "scaling-and-polishing": [
    {
      question: "Does scaling weaken or scratch tooth enamel?",
      answer:
        "No. Ultrasonic scaling uses gentle water and vibration to loosen hardened tartar without harming healthy enamel, leaving teeth smoother and easier to clean.",
    },
    {
      question: "How often should I get my teeth cleaned professionally?",
      answer:
        "Many patients benefit from a routine check-up and cleaning every 6 months, though your dentist may recommend a shorter or longer interval based on your gum health.",
    },
    {
      question: "Will my teeth feel sensitive after scaling?",
      answer:
        "Mild, temporary sensitivity to cold water can happen for a day or two if significant tartar was cleared from the gumline. It usually settles quickly.",
    },
    {
      question: "Does scaling remove deep stains like teeth whitening?",
      answer:
        "Scaling and polishing clear external plaque, tartar, and light surface stains. Deeper yellowing inside the tooth may require supervised teeth whitening if desired.",
    },
  ],
  "teeth-whitening": [
    {
      question: "How is clinic whitening different from home strips?",
      answer:
        "In-clinic whitening is supervised by a dentist who checks your enamel health first and shields your gums before applying brightening gel for more consistent results.",
    },
    {
      question: "Will teeth whitening work on crowns or fillings?",
      answer:
        "No. Whitening gels only lighten natural tooth enamel and do not change the shade of existing crowns, veneers, or tooth-coloured fillings.",
    },
    {
      question: "How long does the brighter shade last?",
      answer:
        "Longevity depends on everyday habits such as tea, coffee, or smoking, as well as regular brushing and routine cleanings.",
    },
    {
      question: "What should I avoid right after whitening?",
      answer:
        "For the first 24 to 48 hours, it helps to avoid dark staining foods and beverages (such as strong tea, coffee, or turmeric-rich sauces) while enamel pores settle.",
    },
  ],
  "orthodontic-treatment": [
    {
      question: "Should I choose metal braces, ceramic braces, or clear aligners?",
      answer:
        "Each option has its own advantages depending on tooth alignment complexity, visibility preference, and daily routine. Your dentist will compare suitable choices at your assessment.",
    },
    {
      question: "Is orthodontic treatment only for teenagers?",
      answer:
        "Not at all. Adults frequently straighten their teeth with braces or clear aligners as long as gums and supporting bone are healthy.",
    },
    {
      question: "How often will I need to visit the clinic?",
      answer:
        "Check-in frequency depends on the appliance chosen, allowing your dentist to monitor tooth movement and keep progress comfortable and on track.",
    },
    {
      question: "Do I need retainers after treatment ends?",
      answer:
        "Yes. Retainers hold teeth steady in their new positions so they do not gradually shift back over time.",
    },
  ],
  "crown-and-bridge": [
    {
      question: "What materials are available for crowns and bridges?",
      answer:
        "Tooth-coloured ceramic and zirconia options are widely used for a natural look alongside other durable materials. Your dentist will explain the pros of each option for your specific tooth.",
    },
    {
      question: "Will my new crown match the rest of my teeth?",
      answer:
        "Yes, shades are matched closely against your neighbouring natural teeth so the restoration blends comfortably into your smile.",
    },
    {
      question: "How do I clean around a dental bridge?",
      answer:
        "In addition to regular brushing, flossing tools or interdental brushes help keep the area underneath and around the bridge free from food debris.",
    },
    {
      question: "What happens if a temporary crown feels loose?",
      answer:
        "Call the clinic or message on WhatsApp so it can be checked and re-secured promptly while your permanent restoration is being prepared.",
    },
  ],
  "veneers-smile-designing": [
    {
      question: "Will veneers make my teeth look overly artificial?",
      answer:
        "Modern smile designing focuses on natural proportions, translucency, and balanced tooth shapes that suit your face rather than an overly bright, uniform look.",
    },
    {
      question: "Do veneers require shaving down my natural teeth?",
      answer:
        "Preparation depends on the veneer type and tooth alignment. Your dentist aims for a conservative approach and explains every step before starting.",
    },
    {
      question: "Can smile designing fix small chips and gaps?",
      answer:
        "Yes, chips, minor spacing, worn edges, and uneven shades are common concerns addressed during a smile designing consultation.",
    },
    {
      question: "How should I care for veneers daily?",
      answer:
        "Brush gently twice a day, floss regularly, avoid biting very hard objects (like ice or bottle caps), and keep up with routine dental check-ups.",
    },
  ],
  "surgical-extraction": [
    {
      question: "Do all wisdom teeth need to be removed?",
      answer:
        "No. Healthy wisdom teeth that come in straight and are easy to clean often do not require removal. Extraction is considered when they are impacted, painful, or affecting nearby teeth.",
    },
    {
      question: "Will I feel pain during the extraction?",
      answer:
        "Local anaesthesia numbs the tooth and surrounding area thoroughly before the extraction begins. You may notice gentle pressure, but tell your dentist immediately if you feel discomfort.",
    },
    {
      question: "What can I eat after a surgical extraction?",
      answer:
        "Cool, soft foods (such as curd, dal, khichdi, or lukewarm soup) are comfortable during the initial days. Avoid very hot, spicy, or crunchy foods near the healing site.",
    },
    {
      question: "Should I avoid rinsing vigorously afterwards?",
      answer:
        "Yes—avoid spitting forcefully or using straws during the first 24 hours so the natural healing clot stays protected. Your dentist will give full aftercare steps before you leave.",
    },
  ],
};
