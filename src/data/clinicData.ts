export const CLINIC_INFO = {
  name: "Smile Architect Orthodontic Center & Dental Clinic",
  shortName: "Smile Architect",
  establishedYear: 2011,
  addressLine1: "3 Aradhana Bunglow, Patil Lane 4",
  addressLine2: "Near Vidya Vikas Circle, Patil Colony",
  cityStatePin: "Nashik, Maharashtra 422005",
  fullAddress:
    "3 Aradhana Bunglow, Patil Lane 4, Near Vidya Vikas Circle, Patil Colony, Nashik, Maharashtra 422005",
  phoneDisplay: "+91 95454 55007",
  phoneHref: "tel:+919545455007",
  whatsappRaw: "919545455007",
  hoursDisplay: "Mon – Sat, 10:00 AM – 9:00 PM",
  hoursLong: "Monday – Saturday, 10:00 AM – 9:00 PM",
  sundayNote: "Sunday Closed",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Smile%20Architect%20Orthodontic%20Center%20and%20Dental%20Clinic%20Nashik&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Smile+Architect+Orthodontic+Center+and+Dental+Clinic+Nashik",
  ratings: {
    googleRating: "4.9",
    googleReviews: "474+",
    practoStories: "414+",
    threeBestScore: "117/120",
    threeBestYears: "7+ Yrs",
    threeBestLabel: "Top 3 Orthodontists in Nashik",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export type DoctorId = "digvijay" | "shweta";
export type DoctorPreference = DoctorId | "either";

export interface DoctorProfile {
  id: DoctorId;
  name: string;
  monogram: string;
  /** Place image directly inside the `public/` folder (e.g. `public/dr-digvijay-patil.jpg`). */
  image: string;
  role: string;
  shortQualification: string;
  registration: string;
  experience: string;
  notableLabel: string;
  bio: string;
  qualifications: string[];
  certifications: string[];
  practiceFocus: string[];
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "digvijay",
    name: "Dr. Digvijay Patil",
    monogram: "DP",
    image: "/dr-digvijay-patil.jpg",
    role: "Chief Orthodontist & Founder",
    shortQualification: "BDS (MUHS), MDS Orthodontics (Manipal)",
    registration: "MSDC A-15047",
    experience: "19+ Years",
    notableLabel: "ThreeBestRated Top 3 · 117/120",
    bio: "Founded Smile Architect in 2011 after completing his MDS in Orthodontics & Dentofacial Orthopaedics at Manipal College of Dental Sciences, Mangalore. His practice centers on careful diagnosis, measured tooth movement, and explaining every phase of treatment before appliances are placed.",
    qualifications: [
      "MDS — Orthodontics & Dentofacial Orthopaedics, Manipal College of Dental Sciences, Mangalore",
      "BDS — Maharashtra University of Health Sciences (MUHS), Nashik",
    ],
    certifications: [
      "Certified in Tweed-Merrifield Technique — Korean Orthodontic Research Institute (2015)",
      "Certified Lingual Orthodontist (2013)",
      "Former Executive Committee Member — Indian Orthodontic Society (2017–2018)",
      "Member — Indian Dental Association (IDA) · Keynote Speaker Award, IDA Bhusawal",
    ],
    practiceFocus: [
      "Clear aligners",
      "Ceramic & metal braces",
      "Lingual orthodontics",
      "Bite & jaw correction",
      "Smile design",
    ],
  },
  {
    id: "shweta",
    name: "Dr. Shweta Patil",
    monogram: "SP",
    image: "/dr-shweta-patil.jpg",
    role: "Senior Dental Surgeon & Family Care Specialist",
    shortQualification: "BDS (MUHS, Nashik, 2013)",
    registration: "MSDC A-24865",
    experience: "11+ Years",
    notableLabel: "99% Patient Recommendation",
    bio: "Leads general, preventive, and restorative family dentistry at Patil Colony. Known among patients for an unhurried, reassuring manner, she focuses on comfortable root canal therapy, children’s dental visits, and conservative tooth-preserving restorations.",
    qualifications: [
      "BDS — Maharashtra University of Health Sciences (MUHS), Nashik (2013)",
    ],
    certifications: [
      "99% patient recommendation across verified public stories",
      "11+ years of continuous clinical practice in family and restorative dentistry",
      "Dedicated experience managing anxious patients and early childhood visits",
    ],
    practiceFocus: [
      "Root canal treatment (RCT)",
      "Pediatric dentistry",
      "Cosmetic restorations",
      "Extractions & fillings",
      "Family checkups",
    ],
  },
];

export type TreatmentCategory =
  | "All"
  | "Orthodontics"
  | "Cosmetic"
  | "Family & Pediatric"
  | "Urgent Care";

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  "All",
  "Orthodontics",
  "Cosmetic",
  "Family & Pediatric",
  "Urgent Care",
];

export interface TreatmentItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<TreatmentCategory, "All">;
  description: string;
  bestSuitedFor: string;
  visitOne: string;
  leadDoctor: DoctorId;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: "clear-aligners",
    index: "01",
    title: "Clear Aligners & Invisible Braces",
    category: "Orthodontics",
    description:
      "Removable, custom-fitted transparent trays that guide teeth gradually into position without metal brackets. Planned around facial symmetry and daily routines.",
    bestSuitedFor:
      "Adults and older teens looking for discreet alignment, including students who travel between Nashik and other cities.",
    visitOne:
      "Arch evaluation, in-house dental imaging, and an honest assessment of whether aligners or fixed braces will deliver a more predictable result.",
    leadDoctor: "digvijay",
  },
  {
    id: "ceramic-metal-braces",
    index: "02",
    title: "Ceramic & Metal Braces",
    category: "Orthodontics",
    description:
      "Fixed orthodontic appliances placed using torque angulation gauges and bracket positioning instruments for controlled correction of crowding, spacing, overbite, and overjet.",
    bestSuitedFor:
      "Children, teens, and adults with moderate to complex bite alignment concerns who want dependable fixed control.",
    visitOne:
      "Full bite and jaw examination, diagnostic records, side-by-side comparison of ceramic versus metal brackets, and a realistic duration estimate.",
    leadDoctor: "digvijay",
  },
  {
    id: "lingual-orthodontics",
    index: "03",
    title: "Lingual Orthodontics",
    category: "Orthodontics",
    description:
      "Custom braces bonded to the inner (tongue-side) surfaces of teeth by a Certified Lingual Orthodontist, keeping appliances completely hidden from view.",
    bestSuitedFor:
      "Professionals and adults seeking fixed-brace precision with complete front-facing discretion.",
    visitOne:
      "Specialist suitability review, speech and comfort briefing, and tailored planning around your bite profile.",
    leadDoctor: "digvijay",
  },
  {
    id: "smile-design-whitening",
    index: "04",
    title: "Smile Design & Teeth Whitening",
    category: "Cosmetic",
    description:
      "Proportion-guided cosmetic improvements including conservative bonding, veneers, and clinically supervised whitening designed to preserve healthy tooth structure.",
    bestSuitedFor:
      "Patients addressing discoloration, minor chips, uneven edges, or small gaps after orthodontic finishing.",
    visitOne:
      "Shade and proportion discussion, enamel health check, and a stepped cosmetic plan showing conservative options first.",
    leadDoctor: "digvijay",
  },
  {
    id: "painless-rct",
    index: "05",
    title: "Root Canal Treatment (RCT)",
    category: "Urgent Care",
    description:
      "Calm, carefully anesthetized endodontic therapy to remove deep infection, ease pain, and retain the natural tooth rather than extracting it prematurely.",
    bestSuitedFor:
      "Persistent toothache, lingering hot or cold sensitivity, deep decay, or swelling near a gumline.",
    visitOne:
      "Targeted clinical examination, in-house dental imaging to assess root anatomy, immediate comfort measures, and clear sitting plan.",
    leadDoctor: "shweta",
  },
  {
    id: "pediatric-care",
    index: "06",
    title: "Pediatric & Preventive Dentistry",
    category: "Family & Pediatric",
    description:
      "Gentle, unhurried dental checkups, cavity prevention, and early jaw-growth screening so children build comfortable habits early.",
    bestSuitedFor:
      "Children ages 6 to 12 visiting for routine checks, milk-tooth cavities, or early orthodontic timing guidance.",
    visitOne:
      "Slow-paced introductory exam, preventive counseling for parents, and Dr. Digvijay’s input if early jaw guidance looks helpful.",
    leadDoctor: "shweta",
  },
  {
    id: "restorative-family",
    index: "07",
    title: "Fillings, Extractions & Family Care",
    category: "Family & Pediatric",
    description:
      "Everyday restorative dentistry—tooth-colored fillings, gentle extractions, crowns, and dentures—handled with unhurried explanation and patient comfort at the center.",
    bestSuitedFor:
      "Adults and seniors seeking dependable routine maintenance or calm care after previous dental anxiety.",
    visitOne:
      "Full oral health review, discussion of conservative restoration options, and paced scheduling with minimal wait times.",
    leadDoctor: "shweta",
  },
  {
    id: "urgent-dental-care",
    index: "08",
    title: "Urgent Relief & Bracket Repair",
    category: "Urgent Care",
    description:
      "Priority same-day attention during clinic hours for sudden toothaches, fractured teeth, acute swelling, loose orthodontic wires, or detached brackets.",
    bestSuitedFor:
      "Existing orthodontic patients with poking wires and walk-in urgent pain coordinated by phone or WhatsApp.",
    visitOne:
      "Focused triage to relieve discomfort and stabilize the tooth or appliance safely, followed by definitive follow-up scheduling.",
    leadDoctor: "shweta",
  },
];

export type AgeGroupId = "child" | "teen" | "adult";

export const AGE_GROUPS: { id: AgeGroupId; label: string; range: string }[] = [
  { id: "child", label: "Child", range: "6–12" },
  { id: "teen", label: "Teen", range: "13–19" },
  { id: "adult", label: "Adult", range: "20+" },
];

export interface PlannerGoal {
  id: string;
  index: string;
  label: string;
  detail: string;
  recommendedDoctor: DoctorId;
  matchReason: string;
  treatmentSync: string;
  visitOneSteps: string[];
}

export const PLANNER_GOALS: PlannerGoal[] = [
  {
    id: "braces-bite",
    index: "01",
    label: "Braces & bite correction",
    detail: "Crowding, gaps, overbite, or overjet",
    recommendedDoctor: "digvijay",
    matchReason:
      "Complex tooth alignment and bite correction are led directly by our Chief Orthodontist (MDS, Manipal).",
    treatmentSync: "Ceramic & Metal Braces",
    visitOneSteps: [
      "Oral & bite alignment assessment",
      "In-house dental imaging & orthodontic record review",
      "Visual smile walkthrough comparing ceramic, metal, and lingual options",
    ],
  },
  {
    id: "clear-aligners",
    index: "02",
    label: "Clear aligners",
    detail: "Discreet, removable orthodontic trays",
    recommendedDoctor: "digvijay",
    matchReason:
      "Dr. Digvijay Patil plans aligner candidacy, arch symmetry, and outstation check-in intervals.",
    treatmentSync: "Clear Aligners & Invisible Braces",
    visitOneSteps: [
      "Oral assessment & aligner suitability check",
      "In-house dental imaging for arch geometry",
      "Visual smile walkthrough with realistic duration guidance",
    ],
  },
  {
    id: "smile-design",
    index: "03",
    label: "Smile design & whitening",
    detail: "Proportion, veneers, or shade refinement",
    recommendedDoctor: "digvijay",
    matchReason:
      "Facial harmony and conservative cosmetic planning are evaluated together before altering enamel.",
    treatmentSync: "Smile Design & Teeth Whitening",
    visitOneSteps: [
      "Tooth proportion & enamel assessment",
      "Clinical photography / imaging as needed",
      "Visual smile walkthrough outlining conservative options first",
    ],
  },
  {
    id: "toothache-rct",
    index: "04",
    label: "Toothache or root canal",
    detail: "Sensitivity, deep cavity, or pain",
    recommendedDoctor: "shweta",
    matchReason:
      "Dr. Shweta Patil leads calm, reassuring pain relief and tooth-preserving root canal care.",
    treatmentSync: "Root Canal Treatment (RCT)",
    visitOneSteps: [
      "Gentle pain-focused oral assessment",
      "In-house dental imaging to examine root involvement",
      "Clear, unhurried walkthrough of relief and restoration steps",
    ],
  },
  {
    id: "pediatric-checkup",
    index: "05",
    label: "Child’s dental checkup",
    detail: "Preventive visit or early jaw guidance",
    recommendedDoctor: "shweta",
    matchReason:
      "Preventive visits start gently with Dr. Shweta Patil, with Dr. Digvijay consulted if growth guidance is helpful.",
    treatmentSync: "Pediatric & Preventive Dentistry",
    visitOneSteps: [
      "Unhurried, child-paced oral checkup",
      "Jaw growth & cavity-risk screening (imaging only if needed)",
      "Clear preventive walkthrough for parents",
    ],
  },
  {
    id: "urgent-issue",
    index: "06",
    label: "Urgent repair or swelling",
    detail: "Broken wire, chipped tooth, acute pain",
    recommendedDoctor: "shweta",
    matchReason:
      "Immediate comfort triage is scheduled during clinic hours; wire repairs coordinate directly with Dr. Digvijay.",
    treatmentSync: "Urgent Relief & Bracket Repair",
    visitOneSteps: [
      "Priority triage & stabilization assessment",
      "Targeted in-house dental imaging when clinically required",
      "Written follow-up plan before you leave",
    ],
  },
];

export const VISIT_FLOW_STEPS = [
  {
    step: "01",
    title: "Consultation & Listening",
    description:
      "Every appointment begins with an unhurried conversation—understanding what bothers you, your schedule, and any past dental anxiety before examining.",
  },
  {
    step: "02",
    title: "In-House Imaging & Precision Plan",
    description:
      "On-site dental imaging and torque angulation planning let us diagnose accurately during the same visit without referring you across the city.",
  },
  {
    step: "03",
    title: "Clear Timeline & Treatment",
    description:
      "You receive a straightforward explanation of options, expected sittings, and realistic duration so there are no surprises midway through care.",
  },
  {
    step: "04",
    title: "Long-Term Retention & Follow-Up",
    description:
      "Structured retention checks protect your results—including outstation continuity guidance for Nashik students relocating to other cities for college.",
  },
] as const;

export const CLINIC_SPECIFICATIONS = [
  {
    label: "Diagnostics",
    value: "In-house dental imaging for same-visit assessment",
  },
  {
    label: "Orthodontic Instrumentation",
    value: "Torque angulation & bracket positioning tools",
  },
  {
    label: "Waiting Area",
    value: "Calm 8–10 seat lounge with pre-booked scheduling",
  },
  {
    label: "Accessibility",
    value: "Wheelchair-accessible entry for seniors and patients",
  },
  {
    label: "Parking",
    value: "Free parking directly near Patil Lane 4",
  },
  {
    label: "Family Support",
    value: "Dedicated nursing room for visiting parents and infants",
  },
  {
    label: "Payments",
    value: "GPay, UPI, credit & debit cards, and NFC tap-to-pay",
  },
  {
    label: "Student Continuity",
    value: "Record coordination for relocating outstation patients",
  },
] as const;

export type StoryCategory = "All" | "Orthodontics" | "Smile Care" | "Family & RCT";

export const STORY_CATEGORIES: StoryCategory[] = [
  "All",
  "Orthodontics",
  "Smile Care",
  "Family & RCT",
];

export interface PatientVoice {
  id: string;
  category: Exclude<StoryCategory, "All">;
  tag: string;
  quote: string;
  attribution: string;
  platform: string;
}

export const PATIENT_VOICES: PatientVoice[] = [
  {
    id: "overbite-roadmap",
    category: "Orthodontics",
    tag: "20-MONTH OVERBITE & OVERJET",
    quote:
      "Every stage of the twenty-month braces journey was explained clearly in advance—there was never any guesswork about what came next, and the final bite alignment matched what we discussed on day one.",
    attribution: "Orthodontics · Dr. Digvijay Patil",
    platform: "Google",
  },
  {
    id: "student-relocation",
    category: "Orthodontics",
    tag: "OUTSTATION COLLEGE CONTINUITY",
    quote:
      "When our son relocated to Bangalore midway through braces, the clinic guided us practically on records and follow-up timing so his orthodontic progress stayed on track.",
    attribution: "Outstation Student Care · Dr. Digvijay Patil",
    platform: "Google",
  },
  {
    id: "ceramic-planning",
    category: "Smile Care",
    tag: "CERAMIC BRACES & SMILE PLANNING",
    quote:
      "Being shown visually how the smile would gradually change gave us real confidence before starting. The clinic feels calm, spotless, and respectful of appointment times.",
    attribution: "Ceramic Braces · Smile Architect",
    platform: "Practo",
  },
  {
    id: "calm-rct",
    category: "Family & RCT",
    tag: "ROOT CANAL & ANXIETY-FREE CARE",
    quote:
      "I used to put off dental visits out of fear. Dr. Shweta talked me through every step calmly and kept the root canal comfortable from start to finish.",
    attribution: "Root Canal Care · Dr. Shweta Patil",
    platform: "Practo",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "duration",
    question: "How long do braces or clear aligners typically take?",
    answer:
      "Treatment length depends on crowding, bite complexity (such as overbite or overjet), and appointment consistency. Many comprehensive cases run between 12 and 24 months, while simpler alignment can finish sooner. Dr. Digvijay Patil gives you an individual timeline after your clinical exam.",
  },
  {
    id: "first-visit",
    question: "What happens on the first visit, and is imaging done in-house?",
    answer:
      "Your first visit includes an unhurried oral examination followed by in-house dental imaging whenever clinically required. We walk through options clearly before recommending any treatment so you can decide comfortably.",
  },
  {
    id: "appointments",
    question: "Do I need to book in advance?",
    answer:
      "Pre-booked appointments are strongly recommended so waiting times stay minimal. You can request a session window directly via WhatsApp (+91 95454 55007) or call the front desk during clinic hours.",
  },
  {
    id: "sunday",
    question: "Are you open on Sundays?",
    answer:
      "The clinic is closed on Sundays. Regular hours are Monday through Saturday, 10:00 AM – 9:00 PM, including evening slots until 9:00 PM for working professionals and students. Messages sent on Sunday are answered Monday morning.",
  },
  {
    id: "parking-payments",
    question: "Is parking, wheelchair access, and cashless payment available?",
    answer:
      "Yes. At 3 Aradhana Bunglow, Patil Lane 4 near Vidya Vikas Circle, you will find free parking, wheelchair-accessible entry, a dedicated nursing room, an 8–10 seat waiting lounge, and cashless checkout via GPay, UPI, credit or debit cards, and NFC.",
  },
];
