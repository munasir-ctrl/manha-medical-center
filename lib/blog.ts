export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

export const blogCategories: BlogCategory[] = [
  { slug: 'dental', name: 'Dental', description: 'Oral health, dentistry, and orthodontics', icon: 'Smile' },
  { slug: 'pediatrics', name: 'Pediatrics', description: 'Child health, vaccinations, and development', icon: 'Baby' },
  { slug: 'womens-health', name: "Women's Health", description: 'Gynecology, pregnancy, and wellness', icon: 'HeartPulse' },
  { slug: 'vaccination', name: 'Vaccination', description: 'Immunization schedules and guidance', icon: 'Syringe' },
  { slug: 'general-medicine', name: 'General Medicine', description: 'Everyday health and family medicine', icon: 'Stethoscope' },
  { slug: 'orthodontics', name: 'Orthodontics', description: 'Braces, aligners, and smile correction', icon: 'Smile' },
  { slug: 'health-tips', name: 'Health Tips', description: 'Practical advice for everyday wellness', icon: 'Lightbulb' },
  { slug: 'insurance', name: 'Insurance', description: 'Understanding health coverage in the UAE', icon: 'ShieldCheck' },
  { slug: 'child-care', name: 'Child Care', description: 'Parenting and child wellness guidance', icon: 'Baby' },
  { slug: 'seasonal-diseases', name: 'Seasonal Diseases', description: 'Preventing and managing seasonal illness', icon: 'CloudRain' },
];

export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  reviewer: string;
  datePublished: string;
  dateModified: string;
  readingTime: number;
  image: string;
  featured: boolean;
  excerpt: string;
  content: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  peopleAlsoAsk: { q: string; a: string }[];
  voiceSearchQuestions: string[];
};

export const articles: BlogArticle[] = [
  {
    slug: 'when-should-your-child-first-visit-dentist',
    title: 'When Should Your Child Have Their First Dental Visit?',
    description:
      'A dentist explains the ideal age for a first dental visit, what to expect, and how to make it a positive experience for your child in Sharjah.',
    category: 'dental',
    author: 'Dr. Aiswarya Shajeev',
    reviewer: 'Dr. Shameena Zahid',
    datePublished: '2024-09-15',
    dateModified: '2026-12-04',
    readingTime: 6,
    image: 'https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
    excerpt:
      'The first dental visit sets the tone for a lifetime of healthy smiles. Here’s when to schedule it and how to prepare your child.',
    content: [
      {
        heading: 'The Ideal Age for a First Dental Visit',
        body: 'Pediatric and dental guidelines recommend scheduling a child’s first dental visit by their first birthday or within six months of their first tooth appearing. Early visits help establish comfort, check early tooth eruption, and catch potential concerns early. At Manha by Well Care Medical Center LLC in Muwaileh, Sharjah, our dental team makes early check-ups gentle and welcoming.',
      },
      {
        heading: 'What to Expect During the First Visit',
        body: 'The first appointment is typically brief and focused on comfort. The dentist checks your child’s teeth, gums, and bite, looks for early signs of decay, and shares practical guidance on brushing, fluoride, feeding habits, and pacifier use so your child feels comfortable with the clinic.',
      },
      {
        heading: 'How to Prepare Your Child',
        body: 'Keep the conversation positive and simple, and avoid words like "pain" or "hurt." Reading picture books about dental visits, playing pretend check-ups at home, and booking when your child is well-rested and fed can all help ease first-visit jitters.',
      },
      {
        heading: 'Building Healthy Habits Early',
        body: 'Routine six-month dental visits allow your dentist to monitor tooth development, provide preventive care such as fluoride or cleaning when appropriate, and support lifelong oral hygiene habits.',
      },
    ],
    faqs: [
      { q: 'At what age should a child first visit the dentist?', a: 'By their first birthday or within six months of the first tooth appearing, whichever comes first.' },
      { q: 'How often should children visit the dentist?', a: 'Every six months for routine check-ups and preventive care.' },
      { q: 'What if my child is nervous about the dentist?', a: 'Our dental team uses a calm, child-friendly approach to help young patients feel safe and relaxed.' },
    ],
    peopleAlsoAsk: [
      { q: 'What happens at a child’s first dental visit?', a: 'A gentle check of teeth and gums, guidance on home brushing and diet, and a friendly introduction to the dental chair.' },
      { q: 'How do I brush my baby’s teeth?', a: 'Use a soft-bristled brush and a smear or rice-sized amount of fluoride toothpaste as advised by your dentist, brushing twice daily.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, when should my baby first see a dentist?',
      'Alexa, what age for a child’s first dental visit?',
    ],
  },
  {
    slug: 'understanding-uae-childhood-vaccination-schedule',
    title: 'Understanding the UAE Childhood Vaccination Schedule',
    description:
      'A clear overview of childhood immunizations in the UAE, what routine vaccines protect against, and how families stay on schedule.',
    category: 'vaccination',
    author: 'Dr. Amna Habib Hassan',
    reviewer: 'Dr. Vandana Pal Bansal',
    datePublished: '2024-10-02',
    dateModified: '2026-12-04',
    readingTime: 8,
    image: 'https://images.pexels.com/photos/3933252/pexels-photo-3933252.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
    excerpt:
      'Routine immunizations protect children and families. Here is a practical guide to staying on track with UAE vaccination schedules.',
    content: [
      {
        heading: 'Why Routine Vaccination Matters',
        body: 'Immunization helps protect infants and children against serious infectious diseases while supporting community health. In the UAE, national immunization guidelines align with international public health standards.',
      },
      {
        heading: 'Overview of the Immunization Timeline',
        body: 'Routine infant and childhood immunizations begin early and continue across key developmental milestones through school age, covering protection against diseases such as tuberculosis, hepatitis B, diphtheria, tetanus, pertussis, polio, measles, mumps, rubella, pneumococcal infections, and varicella according to official schedules.',
      },
      {
        heading: 'Keeping Records Organized for School & Travel',
        body: 'Keeping accurate immunization records helps families stay on schedule and simplifies school enrollment or travel documentation. If a child misses a scheduled appointment, a physician can review records and advise on safe catch-up timing.',
      },
      {
        heading: 'Talking to Your Doctor About Side Effects',
        body: 'Mild, short-term effects such as low-grade fever or soreness at the injection site can occur after vaccination. Your doctor can explain what to expect and when to follow up.',
      },
    ],
    faqs: [
      { q: 'Are childhood vaccinations important in the UAE?', a: 'Yes. Keeping children up to date on recommended immunizations protects against serious illnesses and supports school health requirements.' },
      { q: 'What if my child missed a vaccine appointment?', a: 'Book a medical consultation so a doctor can review your child’s record and recommend an appropriate catch-up plan.' },
      { q: 'Are vaccines safe?', a: 'Vaccines go through strict safety testing and monitoring, with most side effects being mild and temporary.' },
    ],
    peopleAlsoAsk: [
      { q: 'How do I keep track of my child’s vaccinations?', a: 'Keep your official vaccination card or digital record up to date after every visit and ask your clinic for reminders.' },
      { q: 'When should I ask a doctor after a vaccine?', a: 'Contact your clinic if your child has a high fever, persistent crying, unusual drowsiness, or symptoms that concern you.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, what is the UAE vaccination schedule for babies?',
      'Alexa, when do babies get routine vaccines in the UAE?',
    ],
  },
  {
    slug: 'managing-seasonal-allergies-in-uae',
    title: 'Managing Seasonal Allergies in the UAE: A Complete Guide',
    description:
      'Learn how to spot and manage seasonal allergy triggers in the UAE—including dust, outdoor irritants, and indoor air conditioning.',
    category: 'seasonal-diseases',
    author: 'Dr. Amna Habib Hassan',
    reviewer: 'Dr. Heena Kauser Mohammed',
    datePublished: '2024-11-10',
    dateModified: '2026-12-04',
    readingTime: 7,
    image: 'https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
    excerpt:
      'Dusty winds, seasonal pollen, and indoor AC can trigger allergy symptoms across the UAE. Here is how to reduce flare-ups.',
    content: [
      {
        heading: 'Common Allergy Triggers in the UAE',
        body: 'Residents in Sharjah and across the UAE frequently deal with airborne dust, seasonal pollen, and indoor allergens such as dust mites in air-conditioned spaces. Identifying which triggers set off your symptoms makes daily prevention much easier.',
      },
      {
        heading: 'Recognizing Allergy Symptoms',
        body: 'Allergic rhinitis often causes sneezing, clear nasal congestion or runny nose, itchy eyes or throat, and tiredness. When symptoms persist or interfere with sleep or work, a doctor can help distinguish allergies from a viral infection or sinus issue.',
      },
      {
        heading: 'Treatment and Symptom Relief',
        body: 'Depending on symptom severity, doctors may recommend saline rinses, antihistamines, nasal sprays, or targeted allergy management plans. Avoid self-medicating long-term without medical advice, especially for children or patients with asthma.',
      },
      {
        heading: 'Everyday Prevention Steps',
        body: 'Keep windows closed on windy or dusty days, maintain clean AC filters, rinse off after outdoor exposure, and follow prescribed asthma action plans if applicable.',
      },
    ],
    faqs: [
      { q: 'What commonly triggers allergies in the UAE?', a: 'Airborne dust, seasonal pollen, and indoor allergens such as dust mites are frequent triggers.' },
      { q: 'How long can seasonal allergies last?', a: 'Symptoms can last from a few weeks to several months depending on ongoing exposure and management.' },
      { q: 'When should I see a doctor for allergies?', a: 'See a doctor if symptoms last more than a week or two, disrupt sleep, or come with wheezing, facial pain, or fever.' },
    ],
    peopleAlsoAsk: [
      { q: 'How do I tell allergies apart from a cold?', a: 'Allergies commonly cause itchy eyes and sneezing without a fever, whereas colds more often involve body aches, sore throat, or fever.' },
      { q: 'How can I reduce dust allergies indoors?', a: 'Keep AC filters clean, vacuum regularly, and reduce indoor dust buildup.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, how to treat seasonal allergies in the UAE?',
      'Alexa, what causes allergies on dusty days in Sharjah?',
    ],
  },
  {
    slug: '5-signs-you-need-to-see-a-gynecologist',
    title: '5 Signs You Should See a Gynecologist',
    description:
      'From irregular periods to pelvic discomfort, learn common signs that call for a gynecology visit and why timely care matters.',
    category: 'womens-health',
    author: 'Dr. Vandana Pal Bansal',
    reviewer: 'Dr. Amna Habib Hassan',
    datePublished: '2024-12-05',
    dateModified: '2026-12-04',
    readingTime: 5,
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
    excerpt:
      'Paying attention to changes in your cycle, comfort, or reproductive health helps catch issues early.',
    content: [
      {
        heading: 'Irregular or Very Painful Periods',
        body: 'Consistently irregular cycles, unusually heavy bleeding, or severe period pain deserve a medical evaluation. A gynecologist can check for hormonal imbalances, fibroids, or other treatable causes.',
      },
      {
        heading: 'Unusual Discharge or Discomfort',
        body: 'Persistent changes in discharge, irritation, or discomfort can be signs of infection or inflammation that respond well to prompt diagnosis and treatment.',
      },
      {
        heading: 'Pelvic Pain',
        body: 'Ongoing pelvic pain or pain during intercourse should be evaluated rather than ignored so underlying causes can be properly addressed.',
      },
      {
        heading: 'Pregnancy, Antenatal Care & Family Planning',
        body: 'Whether you are planning a pregnancy, need antenatal check-ups and ultrasound guidance, or want contraceptive advice, a specialist can tailor care to your stage of life.',
      },
      {
        heading: 'Routine Check-Ups and Preventive Screening',
        body: 'Scheduling periodic well-woman visits and age-appropriate screenings helps support long-term health and peace of mind.',
      },
    ],
    faqs: [
      { q: 'How often should I visit a gynecologist?', a: 'Many women schedule an annual check-up or visit whenever new symptoms, pregnancy plans, or cycle changes arise.' },
      { q: 'When should I book an appointment promptly?', a: 'Book promptly for severe or worsening pelvic pain, unusual bleeding, fever, or pregnancy-related concerns.' },
    ],
    peopleAlsoAsk: [
      { q: 'When should I worry about pelvic pain?', a: 'Pelvic pain that lasts more than a few days, worsens, or is accompanied by fever or unusual discharge should be checked by a doctor.' },
      { q: 'Are irregular periods common?', a: 'Occasional slight shifts can happen, but frequent irregularity or heavy bleeding is worth discussing with a gynecologist.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, when should I see a gynecologist?',
      'Alexa, are irregular periods a reason to see a doctor?',
    ],
  },
  {
    slug: 'invisalign-vs-braces-which-is-right',
    title: 'Invisalign vs Traditional Braces: Which Is Right for You?',
    description:
      'Compare clear aligners and traditional braces across appearance, comfort, treatment time, and suitability for teeth straightening.',
    category: 'orthodontics',
    author: 'Dr. Thasneem',
    reviewer: 'Dr. Jibran',
    datePublished: '2025-01-15',
    dateModified: '2026-12-04',
    readingTime: 6,
    image: 'https://images.pexels.com/photos/6627562/pexels-photo-6627562.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
    excerpt:
      'Both clear aligners and traditional braces straighten teeth—the best option depends on your bite, lifestyle, and orthodontist’s assessment.',
    content: [
      {
        heading: 'How Clear Aligners Work',
        body: 'Clear aligners use a series of custom-fitted removable trays that gradually move teeth into alignment. They are discreet and easy to remove for eating and brushing, though wearing them consistently as instructed by your orthodontist is essential.',
      },
      {
        heading: 'How Traditional Braces Work',
        body: 'Braces use brackets and archwires adjusted periodically to guide tooth and bite movement. They remain fixed throughout treatment and are widely used across a broad range of alignment and bite cases.',
      },
      {
        heading: 'Comparing Everyday Factors',
        body: 'Clear aligners offer low visibility and removable convenience during meals, while braces stay on continuously and require careful cleaning around brackets. Treatment length varies from person to person based on case complexity.',
      },
      {
        heading: 'Choosing With an Orthodontist',
        body: 'An orthodontic examination and dental assessment help determine which option fits your teeth, jaw alignment, and goals best.',
      },
    ],
    faqs: [
      { q: 'Are clear aligners faster than braces?', a: 'Treatment duration depends on the complexity of tooth movement needed; an orthodontist can give a personalized estimate after an exam.' },
      { q: 'Can adults get orthodontic treatment?', a: 'Yes. Adults regularly get braces or clear aligners to improve tooth alignment and bite function.' },
    ],
    peopleAlsoAsk: [
      { q: 'Which is better: clear aligners or braces?', a: 'Neither is universally better for everyone; suitability depends on bite complexity, daily habits, and clinical recommendations.' },
      { q: 'How often are braces or aligners checked?', a: 'Appointments are typically scheduled every few weeks to monitor progress and make adjustments.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, clear aligners or braces which is better?',
      'Alexa, how long does orthodontic treatment take?',
    ],
  },
  {
    slug: 'understanding-health-insurance-in-uae',
    title: 'Understanding Health Insurance in the UAE: A Patient’s Guide',
    description:
      'Learn how UAE health insurance works for clinic visits, including network coverage, co-payments, and pre-approvals.',
    category: 'insurance',
    author: 'Dr. Iffath',
    reviewer: 'Dr. Amna Habib Hassan',
    datePublished: '2025-02-20',
    dateModified: '2026-12-04',
    readingTime: 7,
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: false,
    excerpt:
      'Knowing how network rules, co-pays, and pre-approvals work helps make clinic visits in Sharjah smoother.',
    content: [
      {
        heading: 'How Health Insurance Works for Clinic Visits',
        body: 'In the UAE, health insurance plans differ by network, policy tier, co-payment terms, and benefit limits. Bringing your Emirates ID and insurance card details helps clinic staff check eligibility quickly.',
      },
      {
        heading: 'In-Network Care and Co-Payments',
        body: 'Visiting a clinic within your insurance network generally allows direct billing according to your plan terms. Depending on your policy, you may have a fixed co-payment or percentage share for consultations, lab tests, or procedures.',
      },
      {
        heading: 'When Pre-Approval Is Needed',
        body: 'Certain diagnostics, dental work, or specialized procedures require insurer pre-approval before treatment begins. Checking your coverage ahead of time helps clarify any out-of-pocket costs.',
      },
      {
        heading: 'Tips Before Your Appointment',
        body: 'Keep your insurance card and Emirates ID handy when booking, and confirm whether a specific doctor, department, or service is covered under your active plan.',
      },
    ],
    faqs: [
      { q: 'How do I check if my insurance works at the clinic?', a: 'Call or message the clinic reception with your insurance provider and card/Emirates ID details before your visit.' },
      { q: 'What is a pre-approval?', a: 'It is prior authorization from your insurance company for specific treatments or tests before they are performed.' },
    ],
    peopleAlsoAsk: [
      { q: 'What should I bring to a clinic visit with insurance?', a: 'Bring your valid Emirates ID and health insurance card or policy details.' },
      { q: 'Why do I sometimes pay a co-payment?', a: 'Many insurance policies include a co-pay amount or percentage set by the insurer and plan tier.' },
    ],
    voiceSearchQuestions: [
      'Hey Google, how does health insurance work in the UAE?',
      'Alexa, what do I need for a doctor visit with insurance in Sharjah?',
    ],
  },
  {
    slug: 'winter-flu-cough-allergies-muwaileh-sharjah',
    title: 'Winter Flu, Cough & Allergies in Muwaileh, Sharjah: When to See a Doctor',
    description:
      'A practical guide for Sharjah families on telling winter flu, viral coughs, and dust allergies apart, plus when to visit a doctor.',
    category: 'seasonal-diseases',
    author: 'Dr. Amna Habib Hassan',
    reviewer: 'Dr. Iffath',
    datePublished: '2026-12-04',
    dateModified: '2026-12-04',
    readingTime: 6,
    image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
    excerpt:
      'Cooler evenings, indoor AC, and shifting winds in Sharjah can trigger winter coughs, flu, and allergies. Know when to book a check-up.',
    content: [
      {
        heading: 'Why Winter Triggers Flu and Allergies in Sharjah',
        body: 'Cooler night air, indoor air conditioning, and dry or dusty winds during winter months can irritate airways and nasal passages in Sharjah. Families commuting or spending time in busy indoor spaces often see seasonal colds, flu-like illness, and allergy flare-ups around the same time.',
      },
      {
        heading: 'Telling Seasonal Flu Apart from Allergies',
        body: 'Allergies more commonly cause sneezing, itchy eyes, and clear runny nose without fever. Viral flu or respiratory infections are more likely to cause fever, body aches, sore throat, fatigue, or a cough that lingers.',
      },
      {
        heading: 'When to See a Doctor Promptly',
        body: 'Seek prompt medical evaluation if you or your child have a high or persistent fever, difficulty breathing or wheezing, chest pain, severe ear or sinus pain, dehydration, or symptoms that worsen after a few days. Young children, older adults, and people with asthma or chronic conditions should be checked early.',
      },
      {
        heading: 'Everyday Prevention for Families',
        body: 'Practice regular handwashing, stay hydrated, keep indoor air clean, and ask a general practitioner about seasonal flu vaccination or symptom relief options.',
      },
    ],
    faqs: [
      {
        q: 'Where can I see a GP doctor for flu or cough in Muwaileh, Sharjah?',
        a: 'Manha by Well Care Medical Center LLC in Muwaileh, Sharjah offers general medicine consultations for fever, cough, flu symptoms, and seasonal allergies.',
      },
      {
        q: 'How do I know if a cough is from allergies or a viral infection?',
        a: 'Allergies often come with sneezing and itchy eyes without fever, while viral flu commonly includes fever, body aches, and fatigue.',
      },
      {
        q: 'When should a child with a winter cough be examined?',
        a: 'Have a child examined if they have fast or labored breathing, wheezing, high fever, poor fluid intake, or a cough that persists or worsens.',
      },
    ],
    peopleAlsoAsk: [
      {
        q: 'How long does a winter viral cough usually last?',
        a: 'Many viral coughs improve within one to two weeks, though mild lingering irritation can last longer; see a doctor if symptoms worsen or persist.',
      },
      {
        q: 'Can winter air conditioning worsen cough and allergies?',
        a: 'Dry air and uncleaned AC filters can irritate sensitive airways and circulate indoor dust.',
      },
    ],
    voiceSearchQuestions: [
      'Hey Google, where is a clinic near Muwaileh Sharjah for flu and cough?',
      'Alexa, when should I see a doctor for winter cough in Sharjah?',
    ],
  },
  {
    slug: 'hijama-cupping-therapy-sharjah-benefits-preparation',
    title: 'Hijama (Cupping Therapy) in Sharjah: Benefits, Safety & How to Prepare',
    description:
      'Learn how medically supervised Hijama cupping therapy works in Sharjah, common reasons patients book it, and how to prepare and care for skin afterward.',
    category: 'health-tips',
    author: 'Dr. Shamsunnisa Hasham',
    reviewer: 'Dr. Amna Habib Hassan',
    datePublished: '2026-12-04',
    dateModified: '2026-12-04',
    readingTime: 6,
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200',
    featured: true,
    excerpt:
      'Interested in Hijama therapy in Sharjah? Here is what to expect, how to prepare before your session, and simple aftercare steps.',
    content: [
      {
        heading: 'What Is Hijama Cupping Therapy?',
        body: 'Hijama (wet cupping therapy) is a traditional cupping practice performed using suction cups and sterile clinical hygiene standards. At Manha by Well Care Medical Center LLC in Sharjah, sessions are conducted in a clinical setting with medical screening prior to treatment.',
      },
      {
        heading: 'Why Patients Book Hijama',
        body: 'Patients commonly seek Hijama for muscle tightness or stiffness in the neck, shoulders, or back, general fatigue, and routine wellness support. A clinician reviews your health history first to make sure the session suits you.',
      },
      {
        heading: 'How to Prepare for Your Appointment',
        body: 'Avoid heavy meals for about two to three hours before your session, drink water earlier in the day, and wear comfortable clothing. Let your practitioner know if you take blood thinners, have diabetes, anemia, or low blood pressure, or are pregnant.',
      },
      {
        heading: 'Aftercare and Recovery',
        body: 'Keep the treated area clean and dry as advised, avoid strenuous workouts or hot saunas right after your visit, and expect temporary circular marks that usually fade over several days.',
      },
    ],
    faqs: [
      {
        q: 'Where can I book Hijama therapy in Sharjah?',
        a: 'Manha by Well Care Medical Center LLC in Sharjah offers Hijama cupping therapy appointments following a clinical health check.',
      },
      {
        q: 'Should I eat right before a Hijama session?',
        a: 'It is generally best to avoid heavy meals for two to three hours beforehand while staying hydrated with water.',
      },
      {
        q: 'Who should speak with a doctor before having Hijama?',
        a: 'Anyone who is pregnant, takes blood thinners, or has bleeding disorders, anemia, or chronic medical conditions should consult a doctor first.',
      },
    ],
    peopleAlsoAsk: [
      {
        q: 'How long do cupping marks last after Hijama?',
        a: 'Circular marks from cupping are temporary and typically fade over several days depending on individual skin and circulation.',
      },
      {
        q: 'What should I avoid after Hijama?',
        a: 'Avoid heavy exercise, saunas, or irritating the treated skin immediately after your session unless advised otherwise by your practitioner.',
      },
    ],
    voiceSearchQuestions: [
      'Hey Google, Hijama therapy clinic in Sharjah?',
      'Alexa, how should I prepare for Hijama cupping therapy?',
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string) {
  return articles.filter((a) => a.category === category);
}

export function getFeaturedArticles() {
  return articles.filter((a) => a.featured);
}

export function getRelatedArticles(departmentSlug: string, limit = 3) {
  const categoryMap: Record<string, string> = {
    'general-medicine': 'general-medicine',
    'family-medicine': 'general-medicine',
    'pediatrics': 'pediatrics',
    'dentistry': 'dental',
    'orthodontics': 'orthodontics',
    'womens-health': 'womens-health',
    'alternative-medicine': 'health-tips',
  };
  const cat = categoryMap[departmentSlug];
  return (cat ? getArticlesByCategory(cat) : articles).slice(0, limit);
}