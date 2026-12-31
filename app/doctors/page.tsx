'use client';

import { useEffect, useMemo, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Search, UserRound } from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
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

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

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

const FALLBACK_DOCTORS: DirectoryDoctor[] = [
  {
    slug: 'dr-sheha-beegum',
    name: 'Dr. Sheha Beegum',
    specialty: 'General Practitioner Dentist',
    qualification: 'BDS',
    experience: '8+ yrs',
    photo: '/dr-sheha-beegum.jpeg',
  },
  {
    slug: 'dr-aiswarya-shajeev',
    name: 'Dr. Aiswarya Shajeev',
    specialty: 'General Dentist',
    qualification: 'BDS',
    experience: '8+ yrs',
    photo: '/dr-aiswarya-shajeev.jpeg',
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
    if (typeof value === 'number' && Number.isFinite(value)) {
      return `${value}+ yrs`;
    }
  }
  return fallback;
}

function resolveDoctorPhoto(item: unknown, slug: string, name: string): string {
  const slugKey = cleanSlug(slug);
  const nameKey = cleanSlug(name);
  if (PHOTO_BY_KEY[slugKey]) return PHOTO_BY_KEY[slugKey];
  if (PHOTO_BY_KEY[nameKey]) return PHOTO_BY_KEY[nameKey];

  const combined = `${slugKey} ${nameKey}`;
  if (combined.includes('dhanya')) return '/dr-dhanya.jpeg';

  const explicitPhoto = readStringField(item, ['photo', 'image', 'avatar', 'portrait'], '');
  if (explicitPhoto) {
    return explicitPhoto.startsWith('/') ? explicitPhoto : `/${explicitPhoto}`;
  }
  return '/dr-sheha-beegum.jpeg';
}

function DoctorCard({ doc, index }: { doc: DirectoryDoctor; index: number }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [doc.photo]);

  const src = !imgError && doc.photo ? encodeURI(doc.photo) : '';
  const displayName = /^dr\.?\s+/i.test(doc.name) ? doc.name : `Dr. ${doc.name}`;
  const safeSlug = doc.slug || 'specialist';
  const profileHref = `/doctors/${encodeURIComponent(safeSlug)}`;
  const bookingHref = `/book?doctor=${encodeURIComponent(safeSlug)}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05, ease: EASE }}
      className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-[#dde9ef] bg-white"
    >
      <Link
        href={profileHref}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#eef7fa]"
      >
        {src ? (
          <img
            src={src}
            alt={`${displayName} — ${doc.specialty}`}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#0f366e]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#2cc4d3]/40 bg-white shadow-xs">
              <UserRound className="h-10 w-10 text-[#008ca0]" aria-hidden="true" />
            </div>
            <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-semibold tracking-wider text-[#0f366e] uppercase">
              {doc.qualification}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0f366e]">
                <Link href={profileHref} className="hover:text-[#008ca0]">
                  {displayName}
                </Link>
              </h2>
              <p className="mt-0.5 text-xs font-semibold text-[#008ca0]">{doc.specialty}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#eef9fb] px-2.5 py-1 text-[11px] font-semibold text-[#0f366e] tabular-nums">
              {doc.experience}
            </span>
          </div>
        </div>

        <div className="mt-4 flex gap-2 border-t border-[#eef4f8] pt-3.5">
          <Link
            href={profileHref}
            className="flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-xl border border-[#dde9ef] text-xs font-semibold text-[#0f366e] transition hover:bg-[#f7fafc]"
          >
            <span>Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={bookingHref}
            className="flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#0f366e] text-xs font-semibold text-white transition hover:bg-[#17488e]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function DoctorsDirectoryContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedSpecialty, setSelectedSpecialty] = useState('ALL');

  const doctorList: DirectoryDoctor[] = useMemo(() => {
    const merged: DirectoryDoctor[] = [];
    const existingSlugs = new Set<string>();

    const rawItems = Array.isArray(doctors) ? doctors : [];
    for (const d of rawItems) {
      const name = readStringField(d, ['name', 'fullName'], 'Specialist');
      const rawSlug = readStringField(d, ['slug', 'id'], '');
      const normalized = cleanSlug(rawSlug) || cleanSlug(name) || `doctor-${merged.length + 1}`;
      if (existingSlugs.has(normalized)) continue;
      existingSlugs.add(normalized);

      merged.push({
        slug: normalized,
        name,
        specialty: readStringField(
          d,
          ['specialty', 'specialization', 'title', 'role', 'department'],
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
          'Experienced'
        ),
        photo: resolveDoctorPhoto(d, normalized, name),
      });
    }

    for (const extra of FALLBACK_DOCTORS) {
      const extraKey = cleanSlug(extra.slug);
      if (!existingSlugs.has(extraKey)) {
        existingSlugs.add(extraKey);
        merged.push(extra);
      }
    }

    return merged;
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

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Doctors', url: '/doctors' },
  ];

  const directorySchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Our Doctors — ${siteConfig.name}`,
    description: `Meet the doctors and specialists at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/doctors'),
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide py-12 sm:py-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#5d738a]"
            >
              {breadcrumbItems.map((c, idx) => (
                <span key={c.url} className="inline-flex items-center gap-2">
                  {idx > 0 && <span>/</span>}
                  {idx === breadcrumbItems.length - 1 ? (
                    <span className="font-semibold text-[#0f366e]">{c.name}</span>
                  ) : (
                    <Link href={c.url || '/'} className="hover:text-[#008ca0]">
                      {c.name}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="max-w-3xl"
            >
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                {siteConfig.name} • {siteConfig.address.area}, {siteConfig.address.city}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                Our Clinical Specialists
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                Licensed dental, orthodontic, Hijama, and general medicine practitioners dedicated to
                clear diagnosis and calm care in Sharjah.
              </p>
            </motion.div>

            <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <select
                aria-label="Select by specialisation"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="min-h-[48px] flex-1 rounded-xl border border-[#dde9ef] bg-white px-4 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
              >
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec === 'ALL' ? 'All Specialisations' : spec}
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
                  className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-white pr-10 pl-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                />
                <Search
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </section>

        <main className="container-wide py-12 sm:py-16">
          {filteredDoctors.length === 0 ? (
            <div className="rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-10 text-center">
              <p className="text-base font-semibold text-[#0f366e]">
                No doctors matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedSpecialty('ALL');
                }}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0f366e] px-5 text-xs font-semibold text-white uppercase transition hover:bg-[#17488e]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredDoctors.map((doc, idx) => (
                <DoctorCard key={doc.slug} doc={doc} index={idx} />
              ))}
            </div>
          )}
        </main>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(directorySchema) }}
        />
      </div>
    </SmoothScroll>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <DoctorsDirectoryContent />
    </Suspense>
  );
}