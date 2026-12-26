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
  ShieldCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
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

const PHOTO_BY_KEY: Record<string, string> = {
  'aiswarya-shajeev': '/dr-aiswarya-shajeev.jpeg',
  'amna-habib-hassan': '/dr-amna-habib-hassan.jpeg',
  'asna-haroon': '/dr-asna-haroon.jpeg',
  'dhanya': '/dr-dhanya.jpeg',
  'dhanya-kamalakshan': '/dr-dhanya.jpeg',
  'dhanya-kamalakshan-belchada': '/dr-dhanya.jpeg',
  'heena-kauser-mohammed': '/dr-heena-kauser-mohammed.jpeg',
  'iffath': '/dr-iffath.jpeg',
  'jibran': '/dr-jibran.jpeg',
  'shameena-zahid': '/dr-shameena-zahid.jpeg',
  'shamsunnisa-hasham': '/dr-shamsunnisa-hasham.jpeg',
  'sharmeen-ishaque': '/dr-sharmeen-ishaque.jpeg',
  'sheha-beegum': '/dr-sheha-beegum.jpeg',
  'sneha-beegum': '/dr-sheha-beegum.jpeg',
  'thasneem': '/dr-thasneem.jpeg',
};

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

function resolveProfilePhoto(
  rawImage: string | undefined,
  slug: string,
  name: string
): string {
  const slugKey = cleanSlug(slug);
  const nameKey = cleanSlug(name);

  if (slugKey && PHOTO_BY_KEY[slugKey]) return toSafeImageSrc(PHOTO_BY_KEY[slugKey]);
  if (nameKey && PHOTO_BY_KEY[nameKey]) return toSafeImageSrc(PHOTO_BY_KEY[nameKey]);

  const combined = `${slugKey} ${nameKey}`;
  if (combined.includes('dhanya')) return '/dr-dhanya.jpeg';

  if (rawImage && rawImage.trim()) return toSafeImageSrc(rawImage.trim());
  return '/dr-sheha-beegum.jpeg';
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
  const targetSlug = cleanSlug(rawSlug) || 'specialist';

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

    const resolvedSlug = matched.slug || targetSlug;

    return {
      slug: resolvedSlug,
      name: formatDisplayName(matched.name, targetSlug),
      title: matched.title || 'Specialist',
      specialty: matched.specialty || matched.title || 'Clinical Specialist',
      qualification: `${degreeText}${expText}`,
      experience: expText,
      locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
      languages: langs,
      photo: resolveProfilePhoto(matched.image, resolvedSlug, matched.name || targetSlug),
      treatments: items,
    };
  }

  return {
    slug: targetSlug,
    name: formatDisplayName('', targetSlug),
    title: 'Specialist',
    specialty: 'Clinical Specialist',
    qualification: 'Licensed Clinician',
    experience: 'Experienced Clinician',
    locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
    languages: 'English, Arabic',
    photo: resolveProfilePhoto(undefined, targetSlug, targetSlug),
    treatments: [
      'Clinical Consultation & Diagnosis',
      'Personalized Treatment Planning',
      'Follow-Up & Preventive Care',
    ],
  };
}

export function generateStaticParams() {
  if (!Array.isArray(doctors)) return [];
  return doctors
    .map((doc) => ({ slug: doc.slug || cleanSlug(doc.name || '') }))
    .filter((entry) => Boolean(entry.slug));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}): Promise<Metadata> {
  const resolvedParams = await params;
  const doc = getDoctorProfile(resolvedParams.slug);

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
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolvedParams = await params;
  const doc = getDoctorProfile(resolvedParams.slug);

  const bookingHref = doc.slug ? `/book?doctor=${encodeURIComponent(doc.slug)}` : '/book';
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
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Top Sub-bar */}
        <div className="border-b border-[#dde9ef] bg-[#f7fafc]">
          <div className="container-wide flex h-12 items-center justify-between gap-4 text-xs">
            <Link
              href="/doctors"
              className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Specialists</span>
            </Link>
            <span className="hidden text-[#5d738a] tabular-nums sm:inline">
              {siteConfig.name} • {siteConfig.days} ({siteConfig.time})
            </span>
          </div>
        </div>

        {/* Profile Content */}
        <section className="py-10 sm:py-16">
          <div className="container-wide">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Portrait & Direct Actions */}
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#dde9ef] bg-[#eef7fa] shadow-xs">
                  {doc.photo ? (
                    <img
                      src={doc.photo}
                      alt={`${doc.name} — ${doc.specialty}`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <p className="font-display text-xs font-bold tracking-widest text-[#0f366e] uppercase">
                        {siteConfig.name}
                      </p>
                      <p className="mt-1 text-xs text-[#5d738a]">{doc.locationLabel}</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href={bookingHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-5 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <Calendar className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Book with {doc.name}</span>
                  </Link>

                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${doc.name}`}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#dde9ef] bg-[#f7fafc] text-xs font-semibold text-[#0e8a5f] transition hover:border-[#0e8a5f]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={phoneHref}
                      aria-label={`Call ${siteConfig.name}`}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#dde9ef] bg-[#f7fafc] text-xs font-semibold text-[#0f366e] transition hover:border-[#2cc4d3]"
                    >
                      <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                      <span>Call</span>
                    </a>

                    <a
                      href={`mailto:${siteConfig.email}`}
                      aria-label={`Email ${siteConfig.name}`}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#dde9ef] bg-[#f7fafc] text-xs font-semibold text-[#0f366e] transition hover:border-[#2cc4d3]"
                    >
                      <Mail className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Bio & Treatments */}
              <div className="min-w-0 lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef9fb] px-3.5 py-1 text-xs font-bold tracking-wider text-[#008ca0] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {doc.specialty}
                </span>

                <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-4xl">
                  {doc.name}
                </h1>

                <p className="mt-1.5 text-sm font-semibold text-[#4f667d]">
                  {doc.qualification}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-5 text-sm text-[#4f667d] sm:grid-cols-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#5d738a] uppercase">
                        Location
                      </p>
                      <p className="mt-0.5 font-medium text-[#0f366e]">{doc.locationLabel}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Languages
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#5d738a] uppercase">
                        Languages
                      </p>
                      <p className="mt-0.5 font-medium text-[#0f366e]">{doc.languages}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#5d738a] uppercase">
                        Clinic Hours
                      </p>
                      <p className="mt-0.5 font-medium text-[#0f366e] tabular-nums">
                        {siteConfig.time}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-[#dde9ef] bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                    Treatments &amp; Clinical Focus
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                    {doc.treatments.map((treatment) => (
                      <div
                        key={treatment}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0f2540]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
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
    </SmoothScroll>
  );
}