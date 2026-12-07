import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Phone,
  Mail,
  Calendar,
  MessageCircle,
  MapPin,
  Languages,
  Award,
  Check,
  UserRound,
  ArrowLeft,
} from 'lucide-react';
import { doctors } from '@/lib/doctors';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

interface DoctorProfile {
  slug: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: string;
  locationLabel: string;
  languages: string;
  photo: string;
  treatments: string[];
}

const PHOTO_BY_SLUG: Record<string, string> = {
  'aiswarya-shajeev': '/Dr. Aiswarya Shajeev(GP Dentist).png',
  'sheha-beegum': '/Dr. Sneha Beegum(GP Dentist).png',
  'sneha-beegum': '/Dr. Sneha Beegum(GP Dentist).png',
  'amna-habib-hassan': '/Dr. Amna Habib Hassan-GP Doctor.png',
  'heena-kauser-mohammed': '/Dr. Heena Kauser Mohammed-GP Doctor.png',
  'iffath': '/Dr. Iffath-GP Doctor.png',
  'jibran': '/Dr. Jibran(GP Dentist).png',
  'shameena-zahid': '/Dr. Shameena Zahid(GP Dentist).png',
  'shamsunnisa-hasham': '/Dr. Shamsunnisa Hasham(Hijama).png',
  'sharmeen-ishaque': '/Dr. Sharmeen Ishaque(GP Dentist).png',
  'thasneem': '/Dr. Thasneem(Orthodontist).png',
  'asna-haroon': '/Dr.asna-haroon-gp-dentist.png',
};

const MANHA_DOCTORS: Record<string, DoctorProfile> = {
  'sheha-beegum': {
    slug: 'sheha-beegum',
    name: 'Dr. Sheha Beegum',
    specialty: 'General Practitioner Dentist',
    qualification: 'BDS • 8+ Years Clinical Experience',
    experience: '8+ Years Experience',
    locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
    languages: 'English, Malayalam, Hindi',
    photo: '/Dr. Sneha Beegum(GP Dentist).png',
    treatments: [
      'Tooth-Colored Composite Fillings',
      'Root Canal Treatment & Endodontics',
      'Dental Crowns & Bridges',
      'Scaling, Polishing & Gum Therapy',
      'Gentle Tooth Extractions',
      'Pediatric & Preventive Dental Care',
      'Smile Aesthetics & Whitening Guidance',
      'Emergency Dental Pain Relief',
    ],
  },
  'aiswarya-shajeev': {
    slug: 'aiswarya-shajeev',
    name: 'Dr. Aiswarya Shajeev',
    specialty: 'General Dentist',
    qualification: 'BDS • 8+ Years Clinical Experience',
    experience: '8+ Years Experience',
    locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
    languages: 'English, Malayalam, Hindi',
    photo: '/Dr. Aiswarya Shajeev(GP Dentist).png',
    treatments: [
      'Comprehensive Oral Examinations',
      'Aesthetic Restorations & Veneers',
      'Restorative Fillings & Sealants',
      'Periodontal Maintenance & Hygiene',
      'Restorative Crown & Bridge Care',
      'Preventive Checkups for Families',
      'Tooth Sensitivity Management',
      'Post-Treatment Oral Care Guidance',
    ],
  },
};

function normalizeSlug(raw: string): string {
  return decodeURIComponent(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^dr\.?\s*/i, '')
    .replace(/^dr-/, '');
}

function readString(item: unknown, keys: string[]): string | undefined {
  if (!item || typeof item !== 'object') return undefined;
  const record = item as Record<string, unknown>;
  for (const key of keys) {
    const val = record[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      return val.trim();
    }
  }
  return undefined;
}

function readStringArray(item: unknown, keys: string[]): string[] | undefined {
  if (!item || typeof item !== 'object') return undefined;
  const record = item as Record<string, unknown>;
  for (const key of keys) {
    const val = record[key];
    if (Array.isArray(val)) {
      const items = val
        .filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0)
        .map((entry) => entry.trim());
      if (items.length > 0) return items;
    }
  }
  return undefined;
}

function getDoctor(rawSlug: string): DoctorProfile | null {
  const slug = normalizeSlug(rawSlug);

  if (Array.isArray(doctors)) {
    const found = doctors.find((d) => {
      const dSlug = normalizeSlug(readString(d, ['slug', 'id']) || '');
      const nSlug = normalizeSlug(
        (readString(d, ['name', 'fullName']) || '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
      );
      return dSlug === slug || nSlug === slug;
    });

    if (found) {
      const preset = MANHA_DOCTORS[slug];
      const langArray = readStringArray(found, ['languages']);
      const treatmentArray = readStringArray(found, ['services', 'treatments']);
      const explicitPhoto = readString(found, ['photo', 'image', 'avatar', 'portrait']);
      const photo = explicitPhoto
        ? explicitPhoto.startsWith('/')
          ? explicitPhoto
          : `/${explicitPhoto}`
        : PHOTO_BY_SLUG[slug] || preset?.photo || '';

      return {
        slug: readString(found, ['slug', 'id']) || slug,
        name: readString(found, ['name', 'fullName']) || preset?.name || 'Specialist',
        specialty:
          readString(found, ['specialty', 'specialization', 'role', 'department']) ||
          preset?.specialty ||
          'Clinical Specialist',
        qualification:
          readString(found, ['qualification', 'qualifications', 'degree', 'credentials']) ||
          preset?.qualification ||
          'Licensed Specialist',
        experience:
          readString(found, ['experience', 'experienceText', 'yearsOfExperience']) ||
          preset?.experience ||
          'Experienced Clinician',
        locationLabel: `${siteConfig.address.area}, ${siteConfig.address.city}`,
        languages:
          (langArray && langArray.join(', ')) || preset?.languages || 'English, Arabic',
        photo,
        treatments: treatmentArray ||
          preset?.treatments || [
            'Clinical Consultation & Diagnosis',
            'Personalized Treatment Planning',
            'Follow-Up & Preventive Care',
          ],
      };
    }
  }

  return MANHA_DOCTORS[slug] || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoctor(slug);

  if (!doc) {
    return {
      title: `Doctor Profile | ${siteConfig.name}`,
      description: siteConfig.description,
    };
  }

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
  const doc = getDoctor(slug);

  if (!doc) {
    notFound();
  }

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment with ${doc.name}.`
  );
  const photoSrc = doc.photo ? encodeURI(doc.photo) : '';

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doc.name,
    medicalSpecialty: doc.specialty,
    ...(photoSrc ? { image: absoluteUrl(photoSrc) } : {}),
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
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#B88A3D]/40 bg-white text-[#0F2342] shadow-sm">
                      <UserRound className="h-12 w-12 text-[#0284C7]" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-bold tracking-widest text-[#0F2342] uppercase">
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