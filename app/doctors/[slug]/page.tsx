'use client';

import { useMemo, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, UserRound } from 'lucide-react';
import { doctors } from '@/lib/doctors';
import { siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

interface DirectoryDoctor {
  slug: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: string;
  photo: string;
}

const PHOTO_BY_KEY: Record<string, string> = {
  'aiswarya-shajeev': '/Dr. Aiswarya Shajeev(GP Dentist).png',
  'sheha-beegum': '/Dr. Sneha Beegum(GP Dentist).png',
  'sneha-beegum': '/Dr. Sneha Beegum(GP Dentist).png',
  'asna-haroon': '/Dr.asna-haroon-gp-dentist.png',
  'jibran': '/Dr. Jibran(GP Dentist).png',
  'shameena-zahid': '/Dr. Shameena Zahid(GP Dentist).png',
  'sharmeen-ishaque': '/Dr. Sharmeen Ishaque(GP Dentist).png',
  'thasneem': '/Dr. Thasneem(Orthodontist).png',
  'shamsunnisa-hasham': '/Dr. Shamsunnisa Hasham(Hijama).png',
  'amna-habib-hassan': '/Dr. Amna Habib Hassan-GP Doctor.png',
  'heena-kauser-mohammed': '/Dr. Heena Kauser Mohammed-GP Doctor.png',
  'iffath': '/Dr. Iffath-GP Doctor.png',
};

const FALLBACK_DOCTORS: DirectoryDoctor[] = [
  {
    slug: 'sheha-beegum',
    name: 'Dr. Sheha Beegum',
    specialty: 'General Practitioner Dentist',
    qualification: 'BDS',
    experience: '8+ Years Experience',
    photo: '/Dr. Sneha Beegum(GP Dentist).png',
  },
  {
    slug: 'aiswarya-shajeev',
    name: 'Dr. Aiswarya Shajeev',
    specialty: 'General Dentist',
    qualification: 'BDS',
    experience: '8+ Years Experience',
    photo: '/Dr. Aiswarya Shajeev(GP Dentist).png',
  },
];

function cleanSlug(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^dr\.?\s*/i, '')
    .replace(/^dr-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function readStringField(item: unknown, keys: string[], fallback: string): string {
  if (!item || typeof item !== 'object') return fallback;
  const record = item as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return fallback;
}

function resolveDoctorPhoto(item: unknown, slug: string, name: string): string {
  const nameKey = cleanSlug(name);
  if (PHOTO_BY_KEY[slug]) return PHOTO_BY_KEY[slug];
  if (PHOTO_BY_KEY[nameKey]) return PHOTO_BY_KEY[nameKey];

  const explicitPhoto = readStringField(item, ['photo', 'image', 'avatar', 'portrait'], '');
  if (explicitPhoto) {
    return explicitPhoto.startsWith('/') ? explicitPhoto : `/${explicitPhoto}`;
  }
  return '';
}

function DoctorCard({ doc }: { doc: DirectoryDoctor }) {
  const [imgError, setImgError] = useState(false);
  const src = !imgError && doc.photo ? encodeURI(doc.photo) : '';

  return (
    <Link
      href={`/doctors/${doc.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#0F2342]/10 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#B88A3D]/50 hover:shadow-lg"
    >
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0]/70 to-[#CBD5E1]/50">
        {src ? (
          <img
            src={src}
            alt={doc.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#0F2342]/70">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#B88A3D]/40 bg-white/90 text-[#0F2342] shadow-xs">
              <UserRound className="h-10 w-10 text-[#0284C7]" aria-hidden="true" />
            </div>
            <span className="rounded-full bg-white/90 px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#0F2342] uppercase">
              {doc.qualification}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-5 text-center">
        <h2 className="font-display text-sm font-bold tracking-wider text-[#B88A3D] uppercase transition-colors group-hover:text-[#0F2342]">
          {doc.name}
        </h2>
        <p className="mt-1.5 text-[11px] font-medium tracking-wider text-[#475569] uppercase">
          {doc.specialty}
        </p>
      </div>
    </Link>
  );
}

function DoctorsDirectoryContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedSpecialty, setSelectedSpecialty] = useState('ALL');

  const doctorList: DirectoryDoctor[] = useMemo(() => {
    const base: DirectoryDoctor[] = Array.isArray(doctors)
      ? doctors.map((d) => {
          const name = readStringField(d, ['name', 'fullName'], 'Specialist');
          const rawSlug = readStringField(d, ['slug', 'id'], '');
          const normalized = cleanSlug(rawSlug) || cleanSlug(name);

          return {
            slug: normalized,
            name,
            specialty: readStringField(
              d,
              ['specialty', 'specialization', 'role', 'department'],
              'Clinical Specialist'
            ),
            qualification: readStringField(
              d,
              ['qualification', 'qualifications', 'degree', 'credentials'],
              'Licensed Clinician'
            ),
            experience: readStringField(
              d,
              ['experience', 'experienceText', 'yearsOfExperience'],
              'Experienced Clinician'
            ),
            photo: resolveDoctorPhoto(d, normalized, name),
          };
        })
      : [];

    const existingSlugs = new Set(base.map((item) => item.slug));
    for (const extra of FALLBACK_DOCTORS) {
      if (!existingSlugs.has(extra.slug)) {
        base.push(extra);
      }
    }
    return base;
  }, []);

  const specialties = useMemo(() => {
    const set = new Set<string>();
    for (const doc of doctorList) {
      if (doc.specialty) set.add(doc.specialty);
    }
    return ['ALL', ...Array.from(set)];
  }, [doctorList]);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctorList.filter((doc) => {
      const matchesSpec =
        selectedSpecialty === 'ALL' || doc.specialty === selectedSpecialty;
      if (!matchesSpec) return false;
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q)
      );
    });
  }, [doctorList, query, selectedSpecialty]);

  const directorySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Our Doctors — ${siteConfig.name}`,
    description: `Meet the doctors and specialists at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/doctors'),
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F2342] antialiased">
      <section className="border-b border-[#0F2342]/10 bg-white py-10 sm:py-14">
        <div className="container-wide text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#B88A3D] uppercase">
            {siteConfig.name} • {siteConfig.address.area}, {siteConfig.address.city}
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0F2342] uppercase sm:text-4xl">
            Our Clinical Team
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#475569] sm:text-base">
            Experienced dental and medical specialists dedicated to gentle, transparent care in
            Sharjah.
          </p>

          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <select
              aria-label="Select by specialisation"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="min-h-[46px] flex-1 rounded-sm border border-[#CBD5E1] bg-white px-3.5 text-xs font-semibold tracking-wider text-[#0F2342] uppercase focus:border-[#0284C7] focus:outline-none"
            >
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec === 'ALL' ? 'SELECT BY SPECIALISATION' : spec}
                </option>
              ))}
            </select>

            <div className="relative flex-1">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor or specialty..."
                aria-label="Search doctors"
                className="min-h-[46px] w-full rounded-sm border border-[#CBD5E1] bg-white pr-10 pl-3.5 text-sm text-[#0F2342] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-none"
              />
              <Search
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-wide">
          {filteredDoctors.length === 0 ? (
            <div className="rounded-xl border border-[#0F2342]/10 bg-white p-10 text-center">
              <p className="text-base font-semibold text-[#0F2342]">
                No doctors matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedSpecialty('ALL');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#0F2342] px-5 text-xs font-semibold text-white uppercase"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredDoctors.map((doc) => (
                <DoctorCard key={doc.slug} doc={doc} />
              ))}
            </div>
          )}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Doctors', url: '/doctors' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(directorySchema) }}
      />
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6]" />}>
      <DoctorsDirectoryContent />
    </Suspense>
  );
}