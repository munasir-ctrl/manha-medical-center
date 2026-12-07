import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, Languages, Sparkles } from 'lucide-react';
import { doctors } from '@/lib/doctors';
import { departments } from '@/lib/departments';
import { siteConfig } from '@/lib/site';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Our Doctors & Specialists',
  description:
    'Meet the qualified doctors and specialists at Manha Medical Center (formerly Wellcare Medical Center) in Commercial Muwailah, Sharjah. Browse by specialty and book your appointment online.',
  alternates: { canonical: '/doctors' },
  openGraph: {
    title: 'Our Doctors & Specialists | Manha Medical Center Sharjah',
    description:
      'Browse experienced physicians and specialists at Manha Medical Center in Commercial Muwailah, Sharjah, UAE.',
    url: '/doctors',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Doctors & Specialists | Manha Medical Center Sharjah',
    description:
      'Qualified doctors and specialists at Manha Medical Center in Commercial Muwailah, Sharjah.',
  },
};

const formatDisplayName = (name: string) =>
  /^dr\.?\s/i.test(name.trim()) ? name.trim() : `Dr. ${name.trim()}`;

export default function DoctorsPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Doctors', url: '/doctors' },
  ];

  const clinicId = `${absoluteUrl('/')}#clinic`;

  const doctorsDirectorySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Our Doctors & Specialists — ${siteConfig.name}`,
    description: `Qualified specialists at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}, UAE.`,
    url: absoluteUrl('/doctors'),
    about: {
      '@id': clinicId,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: doctors.length,
      itemListElement: doctors.map((doc, index) => {
        const displayName = formatDisplayName(doc.name);
        const dept = departments.find((d) => d.slug === doc.departmentSlug);

        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Physician',
            name: displayName,
            jobTitle: doc.title,
            url: absoluteUrl(`/doctors/${doc.slug}`),
            image: absoluteUrl(doc.image),
            ...(Array.isArray(doc.languages) && doc.languages.length > 0
              ? { knowsLanguage: doc.languages }
              : {}),
            ...(dept?.shortName
              ? {
                  medicalSpecialty: dept.shortName,
                }
              : {}),
            worksFor: {
              '@id': clinicId,
            },
          },
        };
      }),
    },
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="bg-radial-gradient relative py-10 sm:py-16 md:py-24">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-16">
            <span className="bg-primary-soft text-primary mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Medical Team • Sharjah</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl">
              Meet our <span className="text-gradient">specialists</span>
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-lg md:text-xl">
              Experienced doctors and specialists at {siteConfig.name} in {siteConfig.address.area},{' '}
              {siteConfig.address.city} committed to compassionate, evidence-based care for your
              family.
            </p>
          </div>

          {/* Doctors Grid - Optimized for mobile & tablet layout */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8 xl:grid-cols-4">
            {doctors.map((doc) => {
              const dept = departments.find((d) => d.slug === doc.departmentSlug);
              const displayName = formatDisplayName(doc.name);

              return (
                <Link
                  key={doc.slug}
                  href={`/doctors/${doc.slug}`}
                  className="group focus-ring block h-full rounded-2xl sm:rounded-3xl"
                >
                  <article className="card-hover glass flex h-full flex-row overflow-hidden rounded-2xl border border-border/80 shadow-sm transition-all duration-300 hover:shadow-2xl sm:flex-col sm:rounded-3xl">
                    <div className="relative w-28 shrink-0 overflow-hidden bg-muted sm:aspect-[4/5] sm:w-full">
                      <img
                        src={doc.image}
                        alt={`${displayName}, ${doc.title} at ${siteConfig.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 hidden bg-gradient-to-t from-black/80 via-black/20 to-transparent sm:block"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 hidden p-5 text-white sm:block">
                        <h2 className="font-display text-xl font-bold leading-snug">
                          {displayName}
                        </h2>
                        <p className="mt-0.5 text-sm font-medium text-white/80">{doc.title}</p>
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between bg-card/50 p-3.5 backdrop-blur-sm sm:p-6">
                      <div>
                        {/* Mobile title & specialty header */}
                        <div className="mb-2 sm:hidden">
                          <h2 className="font-display text-base font-bold leading-snug text-foreground">
                            {displayName}
                          </h2>
                          <p className="text-xs font-medium text-muted-foreground">{doc.title}</p>
                        </div>

                        <div className="mb-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted-foreground sm:mb-3 sm:gap-3 sm:text-xs">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-secondary/80 px-2 py-1 sm:px-2.5">
                            <Award
                              className="h-3 w-3 shrink-0 text-primary sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                            <span className="tabular-nums">{doc.experience}+ yrs</span>
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-lg bg-secondary/80 px-2 py-1 sm:px-2.5">
                            <Languages
                              className="h-3 w-3 shrink-0 text-primary sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                            <span className="tabular-nums">{doc.languages.length} langs</span>
                          </span>
                        </div>

                        {dept?.shortName && (
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
                            {dept.shortName}
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex min-h-[44px] items-center justify-between border-t border-border/60 pt-2 text-xs font-semibold text-primary sm:mt-4 sm:pt-3 sm:text-sm">
                        <span>View profile</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(doctorsDirectorySchema) }}
      />
    </div>
  );
}