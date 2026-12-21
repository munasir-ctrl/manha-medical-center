import { siteConfig } from '@/lib/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface PhysicianSchemaInput {
  name: string;
  slug: string;
  title: string;
  specialty: string;
  bio: string;
  languages?: string[];
  image?: string;
}

export interface DepartmentSchemaInput {
  name: string;
  shortName?: string;
  slug: string;
  description: string;
  image?: string;
}

export interface ArticleSchemaInput {
  title: string;
  slug: string;
  description?: string;
  excerpt?: string;
  image?: string;
  author: string;
  reviewer?: string;
  category?: string;
  datePublished: string;
  dateModified: string;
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
          'Manha by Wellcare Medical Center LLC',
          'Manha Medical Center',
          'Manha Medical Center Sharjah',
          'Wellcare Medical Center',
          'Wellcare Medical Center Sharjah',
        ],
        url: clinicUrl,
        sameAs: [
          siteConfig.social.instagram,
          siteConfig.social.facebook,
          siteConfig.social.tiktok,
        ],
        telephone: siteConfig.phone,
        email: siteConfig.email,
        description: siteConfig.description,
        medicalSpecialty: [
          'GeneralPractice',
          'Pediatric',
          'Gynecologic',
          'Dentistry',
          'Orthodontic',
          'Pathology',
        ],
        isAcceptingNewPatients: true,
        priceRange: siteConfig.priceRange,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.emirate,
          addressCountry: siteConfig.address.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.lat,
          longitude: siteConfig.geo.lng,
        },
        areaServed: [
          { '@type': 'City', name: siteConfig.address.city },
          { '@type': 'Place', name: `${siteConfig.address.area}, ${siteConfig.address.city}` },
          { '@type': 'Country', name: siteConfig.address.country },
        ],
        hasMap: 'https://maps.google.com/?q=Manha+by+Well+Care+Medical+Center+LLC+Muwailah+Sharjah',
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
            opens: siteConfig.openingHours24h.opens,
            closes: siteConfig.openingHours24h.closes,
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
        description: `Official website of ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}, ${siteConfig.address.country}.`,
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

export function physicianSchema(doctor: PhysicianSchemaInput) {
  const clinicId = `${absoluteUrl('/')}#clinic`;
  const doctorUrl = absoluteUrl(`/doctors/${doctor.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${doctorUrl}#physician`,
    name: doctor.name,
    jobTitle: doctor.title,
    description: doctor.bio,
    url: doctorUrl,
    ...(doctor.image ? { image: absoluteUrl(doctor.image) } : {}),
    medicalSpecialty: doctor.specialty,
    ...(doctor.languages && doctor.languages.length > 0
      ? { knowsLanguage: doctor.languages }
      : {}),
    worksFor: {
      '@id': clinicId,
    },
  };
}

export function medicalSpecialtySchema(dept: DepartmentSchemaInput) {
  const clinicId = `${absoluteUrl('/')}#clinic`;
  const deptUrl = absoluteUrl(`/departments/${dept.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${deptUrl}#webpage`,
    name: dept.name,
    description: dept.description,
    url: deptUrl,
    ...(dept.image ? { primaryImageOfPage: absoluteUrl(dept.image) } : {}),
    isPartOf: {
      '@id': `${absoluteUrl('/')}#website`,
    },
    publisher: {
      '@id': clinicId,
    },
    about: {
      '@type': 'MedicalSpecialty',
      name: dept.name,
    },
  };
}

export function articleSchema(article: ArticleSchemaInput) {
  const clinicId = `${absoluteUrl('/')}#clinic`;
  const articleUrl = absoluteUrl(`/blog/${article.slug}`);
  const summary = article.description || article.excerpt || article.title;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${articleUrl}#article`,
    headline: article.title,
    name: article.title,
    description: summary,
    url: articleUrl,
    ...(article.image ? { image: absoluteUrl(article.image) } : {}),
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    ...(article.category ? { articleSection: article.category } : {}),
    author: {
      '@type': 'Person',
      name: article.author,
      worksFor: { '@id': clinicId },
    },
    ...(article.reviewer
      ? {
          reviewedBy: {
            '@type': 'Person',
            name: article.reviewer,
            worksFor: { '@id': clinicId },
          },
        }
      : {}),
    publisher: {
      '@id': clinicId,
    },
    isPartOf: {
      '@id': `${absoluteUrl('/')}#website`,
    },
  };
}