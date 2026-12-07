import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  Mail,
  Calendar,
  MessageCircle,
  MapPin,
  Languages,
  Award,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { doctors } from '@/lib/doctors';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

interface DoctorProfileData {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  qualification: string;
  experience: string;
  locationLabel: string;
  languages: string;
  photo: string;
  treatments: string[];
}

function cleanSlug(raw: string): string {
  return decodeURIComponent(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^dr\.?\s*/i, '')
    .replace(/^dr-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toSafeImageSrc(rawPath: string): string {
  if (!rawPath) return '';
  try {
    const decoded = decodeURIComponent(rawPath);
    return encodeURI(decoded.startsWith('/') ? decoded : `/${decoded}`);
  } catch {
    return encodeURI(rawPath.startsWith('/') ? rawPath : `/${rawPath}`);
  }
}

function formatDisplayName(rawName: string, slug: string): string {
  const trimmed = (rawName || '').trim();
  if (trimmed) {
    return /^dr\.?\s+/i.test(trimmed) ? trimmed : `Dr. ${trimmed}`;
  }
  if (slug) {
    return `Dr. ${slug
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')}`;
  }
  return 'Dr. Specialist';
}

function getDoctorProfile(rawSlug: string): DoctorProfileData {
  const targetSlug = cleanSlug(rawSlug);

  const matched = Array.isArray(doctors)
    ? doctors.find((doc) => {
        const docSlugClean = cleanSlug(doc.slug || '');
        const docNameClean = cleanSlug(doc.name || '');
        return (
          doc.slug === rawSlug ||
          docSlugClean === targetSlug ||
          docNameClean === targetSlug
        );
      })
    : undefined;

  if (matched) {
    const firstEdu = Array.isArray(matched.education) ? matched.education[0] : undefined;
    const degreeText = firstEdu?.degree ? `${firstEdu.degree} • ` : '';
    const expText =
      typeof matched.experience === 'number' && matched.experience > 0
        ? `${matched.experience}+ Years Clinical Experience`
        : 'Experienced Clinician';

    const langs =
      Array.isArray(matched.languages) && matched.languages.length > 0
        ? matched.languages.join(', ')
        : 'English, Arabic';

    const items =
      Array.isArray(matched.conditions) && matched.conditions.length > 0
        ? matched.conditions
        : [
            'Clinical Consultation & Diagnosis',
            'Personalized Treatment Planning',
            'Follow-Up & Preventive Care',
          ];

    return {
      slug: matched.slug || targetSlug,
      name: formatDisplayName(matched.name, targetSlug),
      title: matched.title || 'Specialist',
      specialty: matched.specialty || matched.title || 'Clinical Specialist',
      qualification: `${degreeText}${expText}`,
      experience: expText,
      locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
      languages: langs,
      photo: toSafeImageSrc(matched.image || ''),
      treatments: items,
    };
  }

  return {
    slug: targetSlug || 'specialist',
    name: formatDisplayName('', targetSlug),
    title: 'Specialist',
    specialty: 'Clinical Specialist',
    qualification: 'Licensed Clinician',
    experience: 'Experienced Clinician',
    locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
    languages: 'English, Arabic',
    photo: '',
    treatments: [
      'Clinical Consultation & Diagnosis',
      'Personalized Treatment Planning',
      'Follow-Up & Preventive Care',
    ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoctorProfile(slug);

  return {
    title: `${doc.name} — ${doc.specialty} | ${siteConfig.name}`,
    description: `${doc.name} (${doc.specialty}) at ${siteConfig.name} in ${doc.locationLabel}. ${doc.qualification}.`,
    alternates: {
      canonical: absoluteUrl(`/doctors/${doc.slug}`),
    },
  };
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDoctorProfile(slug);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment with ${doc.name}.`
  );

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doc.name,
    medicalSpecialty: doc.specialty,
    ...(doc.photo ? { image: absoluteUrl(doc.photo) } : {}),
    url: absoluteUrl(`/doctors/${doc.slug}`),
    worksFor: {
      '@type': 'MedicalClinic',
      name: siteConfig.name,
      url: absoluteUrl('/'),
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F2342] antialiased">
      <div className="border-b border-[#0F2342]/10 bg-white">
        <div className="container-wide flex h-12 items-center justify-between text-xs">
          <Link
            href="/doctors"
            className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#0F2342] hover:text-[#B88A3D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Our Doctors</span>
          </Link>
          <span className="text-[#64748B]">
            {siteConfig.name} • {siteConfig.days} ({siteConfig.time})
          </span>
        </div>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-wide">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl border border-[#0F2342]/10 bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0]/70 to-[#CBD5E1]/50 shadow-xs">
                {doc.photo ? (
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <p className="text-xs font-bold tracking-widest text-[#0F2342] uppercase">
                      {siteConfig.name}
                    </p>
                    <p className="mt-1 text-xs text-[#475569]">{doc.locationLabel}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-center gap-2.5">
                <Link
                  href={`/book?doctor=${doc.slug}`}
                  aria-label={`Book appointment with ${doc.name}`}
                  title="Book Appointment"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F2342] shadow-2xs transition-colors hover:border-[#0F2342] hover:bg-[#0F2342] hover:text-white"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={phoneHref}
                  aria-label={`Call ${siteConfig.name}`}
                  title="Call Clinic"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F2342] shadow-2xs transition-colors hover:border-[#0284C7] hover:bg-[#0284C7] hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label={`Email ${siteConfig.name}`}
                  title="Send Email"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F2342] shadow-2xs transition-colors hover:border-[#B88A3D] hover:bg-[#B88A3D] hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${doc.name}`}
                  title="Chat on WhatsApp"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0E8A5F] shadow-2xs transition-colors hover:border-[#0E8A5F] hover:bg-[#0E8A5F] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <span className="inline-block rounded-md border border-[#E2E8F0] bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#334155]">
                {doc.specialty}
              </span>

              <h1 className="font-display mt-3 text-3xl font-bold tracking-wide text-[#B88A3D] uppercase sm:text-4xl">
                {doc.name}
              </h1>

              <p className="mt-1.5 text-sm font-semibold text-[#0F2342]">
                {doc.qualification}
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-[#334155]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0F2342]">Location:</strong>{' '}
                    {doc.locationLabel} ({siteConfig.address.street})
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Languages className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0F2342]">Languages:</strong>{' '}
                    {doc.languages}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0F2342]">Clinic Hours:</strong>{' '}
                    {siteConfig.days} • {siteConfig.time}
                  </span>
                </div>
              </div>

              <div className="mt-8 rounded-sm border border-[#B88A3D]/45 bg-white p-6 shadow-2xs sm:p-7">
                <h2 className="text-xs font-bold tracking-widest text-[#B88A3D] uppercase">
                  Treatments Offered
                </h2>

                <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {doc.treatments.map((treatment) => (
                    <div key={treatment} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2342]"
                        aria-hidden="true"
                      />
                      <span>{treatment}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Doctors', url: '/doctors' },
              { name: doc.name, url: `/doctors/${doc.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(physicianSchema) }}
      />
    </div>
  );
}