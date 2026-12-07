import { siteConfig } from '@/lib/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function absoluteUrl(path = '/'): string {
  const base = siteConfig.url.trim().replace(/\/+$/, '');
  const cleanPath = path.trim();
  if (!cleanPath || cleanPath === '/') return `${base}/`;
  return `${base}/${cleanPath.replace(/^\/+/, '')}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function organizationSchema() {
  const clinicUrl = absoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': `${clinicUrl}#clinic`,
        name: siteConfig.name,
        alternateName: [
          'Manha Medical Center Sharjah',
          'Wellcare Medical Center',
          'Wellcare Medical Center Sharjah',
        ],
        url: clinicUrl,
        telephone: siteConfig.phone,
        email: 'info@manhamc.ae',
        description:
          'Manha Medical Center (formerly Wellcare Medical Center) is a multi-specialty medical clinic in Commercial Muwailah, Sharjah, UAE, offering family medicine, pediatrics, gynecology, general dentistry, orthodontics, laboratory diagnostics, and Hijama therapy.',
        medicalSpecialty: [
          'GeneralPractice',
          'Pediatric',
          'Gynecologic',
          'Dentistry',
          'Orthodontic',
          'Pathology',
        ],
        isAcceptingNewPatients: true,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Building #6, Ground Floor, Commercial Muwailah, Near Med7 Pharmacy, Opposite Nesto Hypermarket',
          addressLocality: 'Sharjah',
          addressRegion: 'Sharjah',
          addressCountry: 'AE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 25.3029,
          longitude: 55.4465,
        },
        areaServed: [
          { '@type': 'City', name: 'Sharjah' },
          { '@type': 'Place', name: 'Commercial Muwailah, Sharjah' },
          { '@type': 'Country', name: 'United Arab Emirates' },
        ],
        hasMap: 'https://maps.google.com/?q=Manha+Medical+Center+Muwailah+Sharjah',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '08:00',
            closes: '22:00',
          },
        ],
        potentialAction: {
          '@type': 'ReserveAction',
          name: 'Book an Appointment',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: absoluteUrl('/book'),
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${clinicUrl}#website`,
        url: clinicUrl,
        name: siteConfig.name,
        description:
          'Official website of Manha Medical Center in Commercial Muwailah, Sharjah, UAE.',
        inLanguage: ['en', 'ar'],
        publisher: {
          '@id': `${clinicUrl}#clinic`,
        },
      },
    ],
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function medicalWebPageSchema(params: {
  title: string;
  description: string;
  path: string;
  authorName?: string;
  datePublished?: string;
  dateModified?: string;
  about?: string;
}) {
  const url = absoluteUrl(params.path);
  const clinicId = `${absoluteUrl('/')}#clinic`;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: params.title,
    description: params.description,
    url,
    isPartOf: {
      '@id': `${absoluteUrl('/')}#website`,
    },
    about: params.about
      ? {
          '@type': 'MedicalCondition',
          name: params.about,
        }
      : {
          '@id': clinicId,
        },
    publisher: {
      '@id': clinicId,
    },
    ...(params.authorName
      ? {
          author: {
            '@type': 'Person',
            name: params.authorName,
            worksFor: { '@id': clinicId },
          },
        }
      : {}),
    ...(params.datePublished ? { datePublished: params.datePublished } : {}),
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  };
}