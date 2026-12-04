import { siteConfig } from './site';

function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return `${siteConfig.url}/og-image.jpg`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const base = siteConfig.url.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${cleanPath}`;
}

export function organizationSchema() {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'MedicalOrganization', 'LocalBusiness'],
    '@id': `${base}/#organization`,
    name: 'Manha Medical Center',
    alternateName: ['Wellcare Medical Center', 'Manha Medical Center Sharjah'],
    url: base,
    logo: `${base}/logo.svg`,
    image: `${base}/og-image.jpg`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: '$$',
    isAcceptingNewPatients: true,
    medicalSpecialty: [
      'PrimaryCare',
      'Pediatric',
      'Dentistry',
      'Gynecologic',
      'Orthodontics',
      'InternalMedicine',
    ],
    availableService: [
      { '@type': 'MedicalProcedure', name: 'Family Medicine & General Consultation' },
      { '@type': 'MedicalProcedure', name: 'Pediatrics & Child Care' },
      { '@type': 'MedicalProcedure', name: 'General & Cosmetic Dentistry' },
      { '@type': 'MedicalProcedure', name: 'Orthodontics & Braces' },
      { '@type': 'MedicalProcedure', name: 'Obstetrics & Gynecology' },
      { '@type': 'MedicalProcedure', name: 'Internal Medicine' },
      { '@type': 'MedicalTherapy', name: 'Hijama Cupping Therapy' },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Muwaileh, Sharjah' },
      { '@type': 'Place', name: 'Al Zahia, Sharjah' },
      { '@type': 'Place', name: 'University City, Sharjah' },
      { '@type': 'City', name: 'Sharjah' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.emirate,
      postalCode: siteConfig.address.postalCode,
      addressCountry: 'AE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    openingHoursSpecification: siteConfig.hours.map((h: any) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.day,
      opens: h.opens || '08:00',
      closes: h.closes || '23:00',
    })),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.phone,
        contactType: 'appointments',
        areaServed: 'AE',
        availableLanguage: ['English', 'Arabic', 'Malayalam', 'Hindi', 'Urdu'],
      },
      ...(siteConfig.emergency
        ? [
            {
              '@type': 'ContactPoint',
              telephone: siteConfig.emergency,
              contactType: 'emergency',
              areaServed: 'AE',
              availableLanguage: ['English', 'Arabic'],
            },
          ]
        : []),
    ],
    sameAs: Object.values(siteConfig.social || {}).filter(Boolean),
    ...(siteConfig.rating?.value && siteConfig.rating?.count
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: siteConfig.rating.value,
            reviewCount: siteConfig.rating.count,
            bestRating: '5',
          },
        }
      : {}),
  };
}

export function physicianSchema(doctor: {
  name: string;
  slug: string;
  title: string;
  specialty: string;
  bio: string;
  languages: string[];
  image: string;
}) {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${base}/doctors/${doctor.slug}#physician`,
    name: doctor.name,
    jobTitle: doctor.title,
    medicalSpecialty: doctor.specialty,
    description: doctor.bio,
    image: toAbsoluteUrl(doctor.image),
    url: `${base}/doctors/${doctor.slug}`,
    knowsLanguage: doctor.languages,
    worksFor: { '@id': `${base}/#organization` },
  };
}

export function medicalSpecialtySchema(dept: {
  name: string;
  slug: string;
  description: string;
  treatments: { name: string; description: string }[];
}) {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: `${dept.name} at Manha Medical Center Sharjah`,
    description: dept.description,
    url: `${base}/departments/${dept.slug}`,
    about: {
      '@type': 'MedicalClinic',
      '@id': `${base}/#organization`,
      availableService: dept.treatments.map((t) => ({
        '@type': 'MedicalProcedure',
        name: t.name,
        description: t.description,
      })),
    },
    mainEntity: dept.treatments.map((t) => ({
      '@type': 'MedicalProcedure',
      name: t.name,
      description: t.description,
    })),
  };
}

export function articleSchema(article: {
  title: string;
  slug: string;
  description: string;
  image: string;
  author: string;
  reviewer: string;
  datePublished: string;
  dateModified: string;
}) {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: article.title,
    description: article.description,
    image: toAbsoluteUrl(article.image),
    url: `${base}/blog/${article.slug}`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: { '@type': 'Person', name: article.author },
    reviewedBy: { '@type': 'Person', name: article.reviewer },
    publisher: { '@id': `${base}/#organization` },
    lastReviewed: article.dateModified,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${base}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  };
}

export function speakableSchema(cssSelector: string[], pagePath = '') {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector,
    },
    url: pagePath ? `${base}${pagePath.startsWith('/') ? pagePath : `/${pagePath}`}` : base,
  };
}

export function searchActionSchema() {
  const base = siteConfig.url.replace(/\/+$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: base,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${base}/doctors?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}