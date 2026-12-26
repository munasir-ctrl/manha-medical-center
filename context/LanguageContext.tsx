'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type Language = 'en' | 'ar';

const STORAGE_KEY = 'manha_lang';

const enTranslations = {
  // Navigation & Common
  home: 'Home',
  departments: 'Departments',
  doctors: 'Doctors',
  healthPackages: 'Health Packages',
  insurance: 'Insurance',
  contact: 'Contact',
  blog: 'Blog',
  about: 'About Us',
  careers: 'Careers',
  faqs: 'FAQs',
  emergency: 'Emergency',
  bookAppointment: 'Book Appointment',
  bookOnline: 'Book Online',
  bookNow: 'Book Now',
  call: 'Call',
  callClinic: 'Call Clinic',
  callClinicDirectly: 'Call Clinic Directly',
  whatsapp: 'WhatsApp',
  commercialMuwailah: 'Commercial Muwailah, Sharjah',
  clinicLocationSummary: 'Building #6, Ground Floor, Near Med7 Pharmacy, Opposite Nesto Hypermarket',
  openToday: 'Open Today',
  search: 'Search',
  close: 'Close',
  learnMore: 'Learn More',
  exploreDepartment: 'Explore Department',
  viewAll: 'View All',
  viewAllPackages: 'View All Packages',
  backToAllArticles: 'Back to All Articles',
  searchPlaceholder: 'Search doctors, dentistry, orthodontics, lab, or Hijama...',

  // Homepage Hero & Strip
  careThatFeelsLike: 'Care That Feels Like',
  heroSubtitle:
    "Multidisciplinary medical, dental, orthodontic, diagnostic laboratory, and Hijama care in Commercial Muwailah, Sharjah.",
  bookAppointmentNow: 'Book Appointment Now',
  quickTriageAndServices: 'Quick Triage & Services',
  meetOurSpecialists: 'Meet Our Clinical Specialists',
  seeAll: 'See All',
  generalMedicine: 'General Medicine',
  generalDentistry: 'General Dentistry',
  dentalCare: 'Dental Care',
  laboratory: 'Diagnostic Laboratory',
  orthodontics: 'Orthodontics',
  hijamaTherapy: 'Hijama Therapy',

  // Live Metrics & Stats
  specializedClinics: 'Specialized Clinics',
  specialistDoctors: 'Specialist Doctors',
  yearsOfCare: 'Years of Care',
  patientsHealed: 'Patients Served',
  sharjahLegacy: 'Sharjah Legacy',
  licensedExperts: 'Licensed Experts',
  insurancePartners: 'Insurance Partners',

  // Departments & Doctors
  specialties: 'Specialties',
  comprehensiveMedicalCare: 'Comprehensive Medical Care',
  viewAllDepartments: 'View All Departments',
  physicians: 'Physicians',
  meetOurExpertSpecialists: 'Meet Our Expert Specialists',
  browseAllDoctors: 'Browse All Doctors',
  availableToday: 'Available Today',
  viewProfileAndSlots: 'View Profile & Slots',
  whenToSeeUs: 'When to See Us',
  treatmentsWeOffer: 'Treatments We Offer',
  procedures: 'Procedures',
  clinicalTechnology: 'Clinical Technology',
  insuranceAcceptedForDept: 'Insurance Accepted for This Department',
  frequentlyAskedQuestions: 'Frequently Asked Questions',
  relatedHealthArticles: 'Related Health Articles',

  // Booking & Quick Card
  instantDeskBooking: 'Instant Desk Booking',
  quickAppointment: 'Quick Appointment',
  quickAppointmentDesc: 'Enter your mobile number to start your booking on WhatsApp.',
  chooseService: 'Choose service',
  mobilePlaceholder: 'Your mobile number (e.g. +971 50...)',
  invalidPhoneError: 'Please enter a valid mobile number (e.g., +971 50 123 4567).',
  bookOnWhatsApp: 'Book on WhatsApp',
  whatsappDraftOpened: 'WhatsApp booking draft opened.',
  orCall: 'Or Call',
  fullName: 'Full Name',
  preferredDate: 'Preferred Date',
  preferredDepartment: 'Preferred Department',
  notesOptional: 'Notes / Symptoms (Optional)',
  confirmBooking: 'Confirm Appointment Request',

  // Health Packages & Testimonials
  preventiveWellness: 'Preventive Wellness',
  healthCheckupPackages: 'Health Checkup Packages',
  healthPackagesSubtitle:
    'Preventive screening and wellness packages tailored for individuals and families in Sharjah.',
  mostPopular: 'Most Popular',
  viewDetails: 'View Details',
  testimonials: 'Testimonials',
  trustedByOurPatientsOnGoogle: 'Trusted By Our Patients on Google',
  testimonialsSubtitle:
    'Verified feedback from families visiting Manha by Well Care Medical Center LLC.',
  verifiedGoogleReview: 'Verified Google Review',

  // Blog & Clinical Review
  healthBlogGuides: 'Health Blog & Patient Guides',
  medicallyReviewedInsights: 'Medically Reviewed Health Insights',
  tableOfContents: 'Contents',
  minRead: 'min read',
  lastUpdated: 'Last updated',
  medicalReviewer: 'Medical reviewer',
  author: 'Author',
  clinic: 'Clinic',
  commonPatientQuestions: 'Common Patient Questions',
  noArticlesInCategory: 'No articles in this category yet.',

  // Insurance, Newsletter & Footer
  accessibility: 'Accessibility & Insurance',
  convenientCareWithSeamlessInsurance: 'Convenient Care with Seamless Insurance',
  insuranceSubtitle:
    'Direct billing and pre-authorization support across major UAE insurance networks.',
  directBilling: 'Direct Insurance Billing',
  directBillingDesc: 'Streamlined approvals with major UAE insurance providers.',
  flexibleHours: 'Flexible Operating Hours',
  flexibleHoursDesc: 'Open daily to fit work and family schedules.',
  acceptedInsurancePartners: 'Accepted Insurance Partners',
  checkYourInsuranceCoverage: 'Check Your Insurance Coverage',
  ctaBannerTitle: 'Ready to Schedule Your Visit?',
  ctaBannerSubtitle:
    'Book an appointment at Manha by Well Care Medical Center LLC or speak with our reception team.',
  quickLinks: 'Resources',
  packages: 'Packages',
  newsletterTitle: 'Health Updates & Checkup Reminders',
  newsletterSubtitle: 'Seasonal wellness tips, screening reminders, and clinic announcements.',
  emailPlaceholder: 'Enter your email',
  subscribe: 'Subscribe',
  subscribedSuccess: 'Thank you for subscribing to clinic updates.',
  privacyPolicy: 'Privacy Policy',
  termsOfUse: 'Terms of Use',
  cookiePolicy: 'Cookie Policy',
  sitemap: 'Sitemap',
  allRightsReserved: 'All rights reserved.',
} as const;

export type TranslationKey = keyof typeof enTranslations;

const translations: Record<Language, Record<TranslationKey, string>> = {
  en: enTranslations,
  ar: {
    // Navigation & Common
    home: 'الرئيسية',
    departments: 'الأقسام',
    doctors: 'الأطباء',
    healthPackages: 'الباقات الصحية',
    insurance: 'التأمين',
    contact: 'اتصل بنا',
    blog: 'المدونة',
    about: 'من نحن',
    careers: 'الوظائف',
    faqs: 'الأسئلة الشائعة',
    emergency: 'الطوارئ',
    bookAppointment: 'حجز موعد',
    bookOnline: 'احجز أونلاين',
    bookNow: 'احجز الآن',
    call: 'اتصل',
    callClinic: 'اتصل بالعيادة',
    callClinicDirectly: 'اتصل بالعيادة مباشرة',
    whatsapp: 'واتساب',
    commercialMuwailah: 'مويلح التجارية، الشارقة',
    clinicLocationSummary: 'مبنى رقم 6، الطابق الأرضي، قرب صيدلية ميد 7، مقابل نستو هايبرماركت',
    openToday: 'مفتوح اليوم',
    search: 'بحث',
    close: 'إغلاق',
    learnMore: 'اعرف المزيد',
    exploreDepartment: 'استكشف القسم',
    viewAll: 'عرض الكل',
    viewAllPackages: 'عرض كافة الباقات',
    backToAllArticles: 'العودة إلى كافة المقالات',
    searchPlaceholder: 'ابحث عن الأطباء، طب الأسنان، التقويم، المختبر، أو الحجامة...',

    // Homepage Hero & Strip
    careThatFeelsLike: 'رعاية تشعرك وكأنك في',
    heroSubtitle:
      'رعاية طبية وسنية وتقويمية ومختبرية وحجامة متعددة التخصصات في مويلح التجارية، الشارقة.',
    bookAppointmentNow: 'احجز موعدك الآن',
    quickTriageAndServices: 'الفرز السريع والخدمات',
    meetOurSpecialists: 'تعرف على أخصائيينا',
    seeAll: 'عرض الكل',
    generalMedicine: 'الطب العام',
    generalDentistry: 'طب الأسنان العام',
    dentalCare: 'عناية بالأسنان',
    laboratory: 'المختبر التشخيصي',
    orthodontics: 'تقويم الأسنان',
    hijamaTherapy: 'علاج الحجامة',

    // Live Metrics & Stats
    specializedClinics: 'عيادات متخصصة',
    specialistDoctors: 'أطباء أخصائيون',
    yearsOfCare: 'سنوات من الرعاية',
    patientsHealed: 'مراجع تمت خدمتهم',
    sharjahLegacy: 'حضور في الشارقة',
    licensedExperts: 'خبراء مرخصون',
    insurancePartners: 'شركاء التأمين',

    // Departments & Doctors
    specialties: 'التخصصات',
    comprehensiveMedicalCare: 'رعاية طبية شاملة',
    viewAllDepartments: 'عرض كافة الأقسام',
    physicians: 'الأطباء',
    meetOurExpertSpecialists: 'تعرف على كبار الأخصائيين',
    browseAllDoctors: 'تصفح كافة الأطباء',
    availableToday: 'متاح اليوم',
    viewProfileAndSlots: 'عرض الملف والمواعيد',
    whenToSeeUs: 'متى تراجعنا',
    treatmentsWeOffer: 'العلاجات المتوفرة',
    procedures: 'الإجراءات الطبية',
    clinicalTechnology: 'التقنيات السريرية',
    insuranceAcceptedForDept: 'التأمين المعتمد لهذا القسم',
    frequentlyAskedQuestions: 'الأسئلة الشائعة',
    relatedHealthArticles: 'مقالات صحية ذات صلة',

    // Booking & Quick Card
    instantDeskBooking: 'حجز فوري عبر الاستقبال',
    quickAppointment: 'حجز سريع',
    quickAppointmentDesc: 'أدخل رقم هاتفك لبدء الحجز عبر واتساب.',
    chooseService: 'اختر الخدمة',
    mobilePlaceholder: 'رقم الجوال (مثال: 050... 971+)',
    invalidPhoneError: 'يرجى إدخال رقم جوال صحيح (مثال: ‎+971 50 123 4567).',
    bookOnWhatsApp: 'احجز عبر واتساب',
    whatsappDraftOpened: 'تم فتح مسودة الحجز على واتساب.',
    orCall: 'أو اتصل على',
    fullName: 'الاسم الكامل',
    preferredDate: 'التاريخ المفضل',
    preferredDepartment: 'القسم المطلوب',
    notesOptional: 'ملاحظات أو أعراض (اختياري)',
    confirmBooking: 'تأكيد طلب الموعد',

    // Health Packages & Testimonials
    preventiveWellness: 'العافية الوقائية',
    healthCheckupPackages: 'باقات الفحص الطبي',
    healthPackagesSubtitle:
      'باقات فحص وقائي مصممة للأفراد والعائلات في الشارقة.',
    mostPopular: 'الأكثر طلباً',
    viewDetails: 'عرض التفاصيل',
    testimonials: 'آراء المراجعين',
    trustedByOurPatientsOnGoogle: 'موثوقون من مراجعينا على جوجل',
    testimonialsSubtitle:
      'تقييمات موثقة من عائلات تراجع مركز منها ويل كير الطبي ذ.م.م.',
    verifiedGoogleReview: 'تقييم جوجل موثق',

    // Blog & Clinical Review
    healthBlogGuides: 'المدونة الصحية وأدلة المرضى',
    medicallyReviewedInsights: 'مقالات طبية مراجعة سريرياً',
    tableOfContents: 'المحتويات',
    minRead: 'دقائق قراءة',
    lastUpdated: 'آخر تحديث',
    medicalReviewer: 'المراجع الطبي',
    author: 'الكاتب',
    clinic: 'المركز',
    commonPatientQuestions: 'أسئلة شائعة للمراجعين',
    noArticlesInCategory: 'لا توجد مقالات في هذا التصنيف حالياً.',

    // Insurance, Newsletter & Footer
    accessibility: 'سهولة الوصول والتأمين',
    convenientCareWithSeamlessInsurance: 'رعاية مريحة مع شبكة تأمين سلسة',
    insuranceSubtitle:
      'فوترة مباشرة ودعم للموافقات المسبقة مع كبرى شبكات التأمين في الإمارات.',
    directBilling: 'الفوترة المباشرة للتأمين',
    directBillingDesc: 'إجراءات موافقة منظمة مع مزودي التأمين المعتمدين.',
    flexibleHours: 'ساعات عمل مرنة',
    flexibleHoursDesc: 'مفتوح يومياً لتناسب جداول العمل والأسرة.',
    acceptedInsurancePartners: 'شركاء التأمين المعتمدون',
    checkYourInsuranceCoverage: 'تحقق من تغطية تأمينك',
    ctaBannerTitle: 'هل أنت مستعد لحجز موعدك؟',
    ctaBannerSubtitle:
      'احجز موعدك في مركز منها ويل كير الطبي ذ.م.م أو تواصل مع فريق الاستقبال.',
    quickLinks: 'روابط مهمة',
    packages: 'الباقات',
    newsletterTitle: 'تحديثات الصحة وتذكيرات الفحص',
    newsletterSubtitle: 'نصائح موسمية وتذكيرات الفحوصات وإعلانات المركز.',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    subscribe: 'اشترك',
    subscribedSuccess: 'شكراً لاشتراكك في تحديثات المركز.',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfUse: 'الشروط والأحكام',
    cookiePolicy: 'سياسة ملفات تعريف الارتباط',
    sitemap: 'خريطة الموقع',
    allRightsReserved: 'جميع الحقوق محفوظة.',
  },
};

interface LanguageContextType {
  lang: Language;
  isRTL: boolean;
  toggleLanguage: (newLang: Language) => void;
  switchLanguage: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') {
        setLang(saved);
      }
    } catch {
      // Ignore storage restrictions in private mobile browsers
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  const toggleLanguage = useCallback((newLang: Language) => {
    setLang(newLang);
  }, []);

  const switchLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[lang][key] ?? translations.en[key] ?? key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      isRTL: lang === 'ar',
      toggleLanguage,
      switchLanguage,
      t,
    }),
    [lang, toggleLanguage, switchLanguage, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}