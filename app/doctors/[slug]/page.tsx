import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getDoctor, doctors } from '@/lib/doctors';
import { siteConfig } from '@/lib/site';
import { physicianSchema, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { Button } from '@/components/ui/button';
import { Clock, Globe, Award, GraduationCap, ArrowLeft } from 'lucide-react';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const formatDisplayName = (name: string) =>
  /^dr\.?\s/i.test(name.trim()) ? name.trim() : `Dr. ${name.trim()}`;

export async function generateStaticParams() {
  return doctors.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};

  const fullName = formatDisplayName(doctor.name);
  const pageTitle = `${fullName} — ${doctor.title}`;
  const pageDescription = `${doctor.bio} Available at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: `/doctors/${doctor.slug}` },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.name}`,
      description: pageDescription,
      url: `/doctors/${doctor.slug}`,
      images: [
        {
          url: doctor.image,
          width: 800,
          height: 600,
          alt: `${fullName}, ${doctor.title} at ${siteConfig.name}`,
        },
      ],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | ${siteConfig.name}`,
      description: pageDescription,
      images: [doctor.image],
    },
  };
}

export default async function DoctorPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const fullName = formatDisplayName(doctor.name);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Doctors', url: '/doctors' },
    { name: fullName, url: `/doctors/${doctor.slug}` },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <main className="relative bg-background py-8 sm:py-16 md:py-24">
        <div className="container-wide relative z-10 max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Main Hero Profile Card */}
          <div className="mb-7 grid items-start gap-5 rounded-2xl border border-border/80 bg-card p-4 shadow-sm sm:mb-12 sm:gap-8 sm:p-8 md:grid-cols-[1fr_2fr] md:p-10">
            {/* Doctor Image */}
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-xl border border-border/40 bg-muted shadow-inner sm:aspect-[4/5] sm:max-w-none">
              <Image
                src={doctor.image}
                alt={`${fullName}, ${doctor.title} at ${siteConfig.name}`}
                fill
                priority
                sizes="(max-width: 640px) 260px, (max-width: 768px) 100vw, 300px"
                className="object-cover object-top"
              />
            </div>

            {/* Doctor Overview */}
            <div className="min-w-0 space-y-3 sm:space-y-4">
              <span className="inline-block rounded-md bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {doctor.specialty}
              </span>
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl md:text-4xl">
                {fullName}
              </h1>
              <p className="border-b border-border/60 pb-3 text-sm font-medium text-muted-foreground sm:pb-4 sm:text-lg">
                {doctor.title} • {siteConfig.address.area}, {siteConfig.address.city}
              </p>

              <div className="space-y-2.5 text-sm text-muted-foreground sm:space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{doctor.availability}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Languages Spoken: {doctor.languages.join(', ')}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="tabular-nums">
                    {doctor.experience}+ Years of Clinical Experience
                  </span>
                </div>
              </div>

              <div className="pt-2 sm:pt-4">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] w-full rounded-xl font-semibold shadow-sm active:scale-[0.99] sm:w-auto sm:px-6"
                >
                  <Link href={`/book?doctor=${doctor.slug}`}>Book Consultation</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Detailed Info Sections */}
          <div className="space-y-5 sm:space-y-8">
            <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-8">
              <h2 className="font-display mb-3 border-b border-border/40 pb-2.5 text-lg font-bold text-foreground sm:mb-4 sm:pb-3 sm:text-2xl">
                Biography
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
                {doctor.bio}
              </p>
            </section>

            {/* Conditions Treated */}
            {doctor.conditions.length > 0 && (
              <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-8">
                <h2 className="font-display mb-3 border-b border-border/40 pb-2.5 text-lg font-bold text-foreground sm:mb-4 sm:pb-3 sm:text-2xl">
                  Treatments &amp; Conditions
                </h2>
                <div className="flex flex-wrap gap-2">
                  {doctor.conditions.map((condition, i) => (
                    <span
                      key={`${condition}-${i}`}
                      className="rounded-lg border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-secondary-foreground sm:text-sm"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Education */}
            {doctor.education.length > 0 && (
              <section className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-8">
                <h2 className="font-display mb-3 flex items-center gap-2 border-b border-border/40 pb-2.5 text-lg font-bold text-foreground sm:mb-4 sm:pb-3 sm:text-2xl">
                  <GraduationCap
                    className="h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>Education &amp; Credentials</span>
                </h2>
                <ul className="space-y-3.5 sm:space-y-4">
                  {doctor.education.map((edu, i) => (
                    <li
                      key={`${edu.degree}-${edu.year}-${i}`}
                      className="border-l-2 border-primary/40 py-0.5 pl-3.5 text-sm sm:pl-4 sm:text-base"
                    >
                      <strong className="block font-semibold text-foreground">{edu.degree}</strong>
                      <span className="text-xs text-muted-foreground sm:text-sm">
                        {edu.institution} ({edu.year})
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-[46px] w-full rounded-xl border-border active:scale-[0.99] sm:w-auto"
              >
                <Link href="/doctors">
                  <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>Back to All Doctors</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <CtaBanner />

      {/* Structured Schemas for SEO & GEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            physicianSchema({
              name: fullName,
              slug: doctor.slug,
              title: doctor.title,
              specialty: doctor.specialty,
              bio: doctor.bio,
              languages: [...doctor.languages],
              image: doctor.image,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
    </div>
  );
}