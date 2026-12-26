export type HealthPackage = {
  slug: string;
  name: string;
  description: string;
  price?: number;
  originalPrice?: number;
  category: 'Wellness Lab' | 'Therapy' | 'Women’s Health' | 'Dental' | 'Orthodontics';
  features: string[];
  popular: boolean;
};

export type Testimonial = {
  name: string;
  comment: string;
  rating: number;
  department: string;
};

export const healthPackages: HealthPackage[] = [
  // --- Manha Wellness Packages ---
  {
    slug: 'manha-wellness-package',
    name: 'Manha Core Wellness Panel',
    description:
      'A foundational multi-system laboratory check covering blood count, diabetes, liver, lipid, and kidney function.',
    category: 'Wellness Lab',
    features: [
      'Complete Blood Count (CBC) — 21 parameters',
      'Diabetes Profile — Fasting Blood Sugar & HbA1c',
      'Liver Function — Bilirubin, SGOT, SGPT, Albumin, Globulin, ALP, GGT & Total Protein',
      'Lipid Profile — Total Cholesterol, HDL, Triglycerides, LDL, VLDL & Ratios',
      'Kidney Function — BUN, Creatinine, Urea, Uric Acid, Calcium & eGFR',
    ],
    popular: false,
  },
  {
    slug: 'wellness-tsh',
    name: 'Wellness Panel + TSH',
    description:
      'Our core preventive blood panel expanded with Thyroid Stimulating Hormone (TSH) screening.',
    category: 'Wellness Lab',
    features: [
      'Includes the complete Manha Core Wellness Panel',
      'TSH thyroid function screening',
    ],
    popular: false,
  },
  {
    slug: 'wellness-thyroid-profile',
    name: 'Wellness Panel + Thyroid Profile',
    description:
      'Comprehensive metabolic screening paired with a full thyroid hormone evaluation.',
    category: 'Wellness Lab',
    features: [
      'Includes the complete Manha Core Wellness Panel',
      'Complete Thyroid Profile',
    ],
    popular: false,
  },
  {
    slug: 'wellness-thyroid-vitamin-d',
    name: 'Wellness + Thyroid + Vitamin D',
    description:
      'An extended diagnostic check covering organ function, thyroid health, and Vitamin D status.',
    category: 'Wellness Lab',
    features: [
      'Includes the complete Manha Core Wellness Panel',
      'Complete Thyroid Profile',
      'Vitamin D screening',
    ],
    popular: false,
  },
  {
    slug: 'wellness-thyroid-vitd-b12',
    name: 'Comprehensive Wellness + Thyroid + D & B12',
    description:
      'Our most thorough preventive laboratory profile assessing multi-system health and essential vitamins.',
    category: 'Wellness Lab',
    features: [
      'Includes the complete Manha Core Wellness Panel',
      'Complete Thyroid Profile',
      'Vitamin D screening',
      'Vitamin B12 screening',
    ],
    popular: true,
  },

  // --- Hijama Therapy ---
  {
    slug: 'hijama-basic',
    name: 'Hijama Therapy — Essential',
    description:
      'Clinical wet cupping designed to support detoxification, circulation, and general wellbeing.',
    category: 'Therapy',
    features: [
      '8–10 cups clinical session',
      'Supports circulation and natural detoxification',
      'Single-use sterile equipment in a calm clinical suite',
    ],
    popular: false,
  },
  {
    slug: 'hijama-silver',
    name: 'Hijama Therapy — Restorative',
    description:
      'Focused cupping therapy targeting muscle tension, stiffness, and localized inflammation.',
    category: 'Therapy',
    features: [
      'Tailored cup placement per session',
      'Targets muscle pain, stiffness, and inflammation',
      'Strict sterile clinical protocol',
    ],
    popular: false,
  },
  {
    slug: 'hijama-gold',
    name: 'Hijama Therapy — Balance Series',
    description:
      'A structured multi-session plan supporting hormonal balance, PCOD care, and recurring tension relief.',
    category: 'Therapy',
    features: [
      '4-session clinical plan (3 + 1 complimentary session)',
      'Tailored cup placement per session',
      'Designed for hormonal balance and ongoing wellness',
    ],
    popular: false,
  },
  {
    slug: 'hijama-platinum',
    name: 'Hijama Therapy — Complete Series',
    description:
      'A long-term therapeutic program created to support immunity, recovery, and sustained energy.',
    category: 'Therapy',
    features: [
      '9-session clinical plan (6 + 3 complimentary sessions)',
      'Tailored cup placement per session',
      'Long-term immune and vitality support',
    ],
    popular: false,
  },

  // --- Women's Health ---
  {
    slug: 'gynaecology-consultation-ultrasound',
    name: 'Gynaecology Consultation & Ultrasound',
    description:
      'Dedicated specialist consultation with on-site ultrasound imaging for proactive women’s health.',
    category: 'Women’s Health',
    features: [
      'Private specialist gynaecology consultation',
      'Diagnostic ultrasound screening',
      'Early risk assessment and personalized care planning',
      'Calm, supportive clinical environment',
    ],
    popular: false,
  },

  // --- Orthodontic Care ---
  {
    slug: 'braces-tightening',
    name: 'Orthodontic Adjustment & Tightening',
    description:
      'Precision follow-up adjustments to keep your orthodontic treatment progressing comfortably on schedule.',
    category: 'Orthodontics',
    features: [
      'Specialist orthodontic assessment',
      'Precision wire and bracket adjustment',
      'Led by Specialist Orthodontist Dr. Thasneem',
    ],
    popular: false,
  },
  {
    slug: 'metal-braces',
    name: 'Metal Braces',
    description:
      'Time-tested, reliable orthodontic alignment for complex and everyday bite correction.',
    category: 'Orthodontics',
    features: [
      'Initial orthodontic evaluation included',
      'Durable precision metal bracket placement',
      'Individualized alignment plan',
    ],
    popular: false,
  },
  {
    slug: 'self-ligating-braces',
    name: 'Self-Ligating Braces',
    description:
      'Low-friction orthodontic brackets designed for smoother adjustments and streamlined visits.',
    category: 'Orthodontics',
    features: [
      'Initial orthodontic evaluation included',
      'Advanced self-ligating bracket system',
      'Modern, comfortable alignment progression',
    ],
    popular: false,
  },
  {
    slug: 'ceramic-braces',
    name: 'Ceramic Braces',
    description:
      'Discreet tooth-colored brackets blending seamlessly with your natural smile.',
    category: 'Orthodontics',
    features: [
      'Initial orthodontic evaluation included',
      'Aesthetic tooth-colored ceramic brackets',
      'Tailored treatment supervision',
    ],
    popular: false,
  },
  {
    slug: 'clear-retainers',
    name: 'Clear Retainers',
    description:
      'Custom-molded transparent retainers to protect and preserve your finished orthodontic alignment.',
    category: 'Orthodontics',
    features: [
      'Precision custom-fit clear trays',
      'Maintains long-term tooth alignment',
      'Lightweight, comfortable, and virtually invisible',
    ],
    popular: false,
  },
  {
    slug: 'invisaligners',
    name: 'Clear Aligners (Invisalign)',
    description:
      'Removable, virtually invisible aligner trays engineered for discreet and comfortable teeth straightening.',
    category: 'Orthodontics',
    features: [
      'Initial orthodontic evaluation included',
      'Custom series of transparent removable aligners',
      'Digital progress tracking and specialist oversight',
    ],
    popular: false,
  },

  // --- General & Kids Dental Care ---
  {
    slug: 'teeth-cleaning',
    name: 'Scaling & Teeth Cleaning',
    description:
      'Gentle professional cleaning to remove plaque and tartar for healthier gums and a brighter smile.',
    category: 'Dental',
    features: [
      'Dental hygiene evaluation',
      'Gentle ultrasonic plaque and tartar removal',
      'Polishing for a clean, refreshed finish',
    ],
    popular: false,
  },
  {
    slug: 'filling',
    name: 'Composite Dental Filling',
    description:
      'Natural tooth-colored restorations designed to repair cavities and protect tooth structure.',
    category: 'Dental',
    features: [
      'Shade-matched composite restoration',
      'Conservative cavity treatment',
      'Gentle, comfort-focused technique',
    ],
    popular: false,
  },
  {
    slug: 'fluoride-treatment',
    name: 'Preventive Fluoride Treatment',
    description:
      'Enamel-strengthening mineral care helping protect both children and adults from tooth decay.',
    category: 'Dental',
    features: [
      'Safe enamel reinforcement for kids and adults',
      'Reduces sensitivity and cavity risk',
      'Quick, non-invasive application',
    ],
    popular: false,
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment (RCT)',
    description:
      'Gentle endodontic care to relieve pain, clear infection, and preserve your natural tooth.',
    category: 'Dental',
    features: [
      'Thorough removal of infected pulp tissue',
      'Targeted pain relief and tooth preservation',
      'Modern sterile instrumentation',
    ],
    popular: false,
  },
  {
    slug: 'teeth-extraction',
    name: 'Tooth Extraction',
    description:
      'Safe, calm removal of compromised teeth under sterile clinical protocols.',
    category: 'Dental',
    features: [
      'Gentle, comfort-first extraction procedure',
      'Strict sterile clinical standards',
      'Clear post-procedure recovery guidance',
    ],
    popular: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Fatima Al Ali',
    comment:
      'Exceptional care and very professional doctors at Manha by Well Care Medical Center LLC. Highly recommended.',
    rating: 5,
    department: 'General Medicine',
  },
  {
    name: 'Mohammed Al Hashmi',
    comment:
      'Very clean clinic in Muwaileh with seamless appointment booking and polite, welcoming staff.',
    rating: 5,
    department: 'Dentistry',
  },
];