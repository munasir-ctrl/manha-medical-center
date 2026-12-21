export const siteConfig = {
  name: 'Manha by Well Care Medical Center LLC',
  shortName: 'Manha Medical',
  tagline: 'Compassionate Care. World-Class Medicine.',
  // Keep description under 160 characters for optimal meta-tag performance
  description:
    'Manha by Well Care Medical Center LLC in Sharjah, UAE — a clinic in Commercial Muwailah offering family medicine, pediatrics, dental, and specialty care.',
  url: 'https://manhamedical.ae',
  alternateNames: [
    'Manha by Wellcare Medical Center LLC',
    'Manha Medical Center',
    'Manha Medical Center Sharjah',
    'Wellcare Medical Center',
    'Wellcare Medical Center Sharjah',
  ],
  // Standardized formats for Schema and mobile tel/WhatsApp links
  phone: '+97165791444',
  phoneDisplay: '+971 6 5791444',
  emergency: '+97165791444',
  whatsapp: '971563599449',
  whatsappDisplay: '+971 56 3599449',
  email: 'info@manhamc.ae',
  address: {
    street:
      'Commercial Muwailah, Building #6, Ground Floor, Near Med7 Pharmacy, Opposite to Nesto Hypermarket',
    area: 'Commercial Muwailah',
    city: 'Sharjah',
    emirate: 'Sharjah',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    postalCode: '00000',
  },
  areaServed: [
    'Commercial Muwailah, Sharjah',
    'Muwailah, Sharjah',
    'Sharjah',
    'United Arab Emirates',
  ],
  geo: {
    lat: 25.2973,
    lng: 55.3714,
  },
  priceRange: '$$',
  days: 'Everyday',
  time: '9:00 AM – 10:30 PM',
  hours: [{ day: 'Everyday', time: '9:00 AM – 10:30 PM' }],
  openingHours24h: {
    opens: '09:00',
    closes: '22:30',
  },
  social: {
    instagram: 'https://www.instagram.com/manha_by_wellcaremedicalcenter/',
    facebook: 'https://www.facebook.com/p/Manha-by-Wellcare-Medical-Center-61568584760799/',
    tiktok: 'https://www.tiktok.com/@manha_medical_center',
    twitter: 'https://twitter.com/manhamedical',
    youtube: 'https://youtube.com/@manhamedical',
    linkedin: 'https://linkedin.com/company/manhamedical',
  },
  insurance: [
    'Daman',
    'Nextcare',
    'ADNIC',
    'Oman Insurance',
    'MetLife',
    'AXA Gulf',
    'Thiqa',
    'Mednet',
    'Al Mashreq',
    'GlobeMed',
    'Sukoon',
    'Bupa Global',
  ],
  rating: {
    value: 4.9,
    count: 1287,
  },
  stats: [
    { label: 'Specialist Doctors', value: 45, suffix: '+' },
    { label: 'Years of Trusted Care', value: 18, suffix: '+' },
    { label: 'Patients Served', value: 120, suffix: 'K+' },
    { label: 'Insurance Partners', value: 30, suffix: '+' },
  ],
  metadataBase: new URL('https://manhamedical.ae'),
} as const;

export type SiteConfig = typeof siteConfig;

export function getPhoneHref(phoneNumber: string = siteConfig.phone): string {
  const digits = phoneNumber.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

export function getWhatsAppHref(
  message?: string,
  whatsappNumber: string = siteConfig.whatsapp
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}