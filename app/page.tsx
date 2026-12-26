'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { doctors } from '@/lib/doctors';

const SPOTLIGHT_DEPARTMENTS = [
  {
    id: 'dental',
    label: 'Dentistry & Ortho',
    headline: 'Precision restorations, braces, and clear aligners.',
    summary:
      'From conservative composite fillings and root canal therapy to ceramic brackets and aligner planning, every case starts with a clear clinical diagnosis.',
    highlights: [
      'Digital diagnostics & gentle endodontics',
      'Metal, ceramic & self-ligating orthodontics',
      'Family & pediatric preventive care',
    ],
    href: '/departments/orthodontics',
    cta: 'Explore Dental & Ortho',
  },
  {
    id: 'lab',
    label: 'Diagnostic Lab',
    headline: 'Preventive blood panels built for clarity.',
    summary:
      'Comprehensive screening covering CBC, HbA1c, lipid profiles, liver and kidney markers, thyroid panels, and vitamins in one visit.',
    highlights: [
      'Core wellness & extended thyroid profiles',
      'Vitamin D and Vitamin B12 screening',
      'Streamlined follow-up with clinic physicians',
    ],
    href: '/health-packages',
    cta: 'View Wellness Panels',
  },
  {
    id: 'hijama',
    label: 'Hijama Therapy',
    headline: 'Sterile clinical cupping in a calm suite.',
    summary:
      'Single-use sterile protocols supporting circulation, muscle recovery, and structured multi-session wellness plans.',
    highlights: [
      'Private, hygienic treatment rooms',
      'Targeted recovery & balance series',
      'Clear pre- and post-session guidance',
    ],
    href: '/departments/hijama-therapy',
    cta: 'Explore Hijama Therapy',
  },
  {
    id: 'medicine',
    label: 'General Medicine',
    headline: 'Decisive primary care for individuals and families.',
    summary:
      'Same-day consultations, acute symptom evaluation, chronic care coordination, and women’s health ultrasound support.',
    highlights: [
      'Appointments & walk-in availability',
      'Direct coordination with lab & imaging',
      'Direct billing across major UAE networks',
    ],
    href: '/departments/general-medicine',
    cta: 'Explore General Medicine',
  },
];

const INSURERS = [
  'Nextcare',
  'NAS',
  'Neuron',
  'Ecare',
  'Riayati',
  'SAICO',
  'Inayah',
  'NGI',
  'Lifeline',
  'FMC',
];

const PHOTO_BY_SLUG: Record<string, string> = {
  'dr-sheha-beegum': '/dr-sheha-beegum.jpeg',
  'sheha-beegum': '/dr-sheha-beegum.jpeg',
  'sneha-beegum': '/dr-sheha-beegum.jpeg',
  'dr-aiswarya-shajeev': '/dr-aiswarya-shajeev.jpeg',
  'aiswarya-shajeev': '/dr-aiswarya-shajeev.jpeg',
  'dr-asna-haroon': '/dr-asna-haroon.jpeg',
  'asna-haroon': '/dr-asna-haroon.jpeg',
  'dr-jibran': '/dr-jibran.jpeg',
  'jibran': '/dr-jibran.jpeg',
  'dr-shameena-zahid': '/dr-shameena-zahid.jpeg',
  'shameena-zahid': '/dr-shameena-zahid.jpeg',
  'dr-shamsunnisa-hasham': '/dr-shamsunnisa-hasham.jpeg',
  'shamsunnisa-hasham': '/dr-shamsunnisa-hasham.jpeg',
  'dr-sharmeen-ishaque': '/dr-sharmeen-ishaque.jpeg',
  'sharmeen-ishaque': '/dr-sharmeen-ishaque.jpeg',
  'dr-thasneem': '/dr-thasneem.jpeg',
  'thasneem': '/dr-thasneem.jpeg',
  'dr-amna-habib-hassan': '/dr-amna-habib-hassan.jpeg',
  'amna-habib-hassan': '/dr-amna-habib-hassan.jpeg',
  'dr-heena-kauser-mohammed': '/dr-heena-kauser-mohammed.jpeg',
  'heena-kauser-mohammed': '/dr-heena-kauser-mohammed.jpeg',
  'dr-iffath': '/dr-iffath.jpeg',
  'iffath': '/dr-iffath.jpeg',
  'dr-dhanya': '/dr-dhanya.png',
  'dhanya': '/dr-dhanya.png',
};

function cleanDoctorKey(raw?: string): string {
  return String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^dr\.?\s*/i, '')
    .replace(/^dr-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveDoctorPhoto(doc?: { slug?: string; name?: string; image?: string }): string {
  if (!doc) return '/dr-sheha-beegum.jpeg';

  const rawSlug = String(doc.slug || '').toLowerCase().trim();
  if (rawSlug && PHOTO_BY_SLUG[rawSlug]) return PHOTO_BY_SLUG[rawSlug];

  const slugKey = cleanDoctorKey(doc.slug);
  if (slugKey && PHOTO_BY_SLUG[slugKey]) return PHOTO_BY_SLUG[slugKey];

  const nameKey = cleanDoctorKey(doc.name);
  if (nameKey && PHOTO_BY_SLUG[nameKey]) return PHOTO_BY_SLUG[nameKey];

  if (doc.image && doc.image.trim()) {
    const normalized = doc.image.startsWith('/') ? doc.image : `/${doc.image}`;
    return encodeURI(normalized);
  }
  return '/dr-sheha-beegum.jpeg';
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState(SPOTLIGHT_DEPARTMENTS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('General & Cosmetic Dentistry');
  const [sentNote, setSentNote] = useState('');
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const phoneHref = getPhoneHref(siteConfig.phone);
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

  const currentSpotlight =
    SPOTLIGHT_DEPARTMENTS.find((d) => d.id === activeTab) ?? SPOTLIGHT_DEPARTMENTS[0];

  const markPhotoBroken = (key: string) => {
    setBrokenPhotos((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const handleQuickBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    const message =
      `Hello ${siteConfig.name}, I would like to book an appointment:\n` +
      `• Department: ${department}\n` +
      (name.trim() ? `• Name: ${name.trim()}\n` : '') +
      `• Phone: ${phone.trim()}`;
    window.open(getWhatsAppHref(message), '_blank', 'noopener,noreferrer');
    setSentNote('Opening WhatsApp with your request...');
    setTimeout(() => setSentNote(''), 4500);
  };

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: `${siteConfig.name} — Multi-Specialty Clinic in ${siteConfig.address.area}, ${siteConfig.address.city}`,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    about: { '@id': `${absoluteUrl('/')}#clinic` },
    isPartOf: { '@id': `${absoluteUrl('/')}#website` },
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Top scroll hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#2cc4d3]"
          aria-hidden="true"
        />

        {/* 1. ARCHITECTURAL HERO */}
        <section
          ref={heroRef}
          className="relative overflow-hidden border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] via-white to-white"
        >
          <div
            className="pointer-events-none absolute -top-28 right-[8%] h-80 w-80 rounded-full bg-[#2cc4d3]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="container-wide relative z-10 py-12 sm:py-16 lg:py-20">
            <div className="flex flex-col justify-between rounded-3xl border border-[#dde9ef] bg-white p-7 shadow-sm sm:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaf1f6] pb-5">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0f366e] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#2cc4d3]" />
                    {siteConfig.address.area}, {siteConfig.address.city}
                  </span>
                  <span className="text-xs font-medium text-[#5d738a] tabular-nums">
                    {siteConfig.days} • {siteConfig.time}
                  </span>
                </div>

                <h1 className="font-display mt-7 max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-[#0f366e] sm:text-5xl lg:text-[3.5rem]">
                  Specialist Medical, Dental &amp; Diagnostic Care.
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4f667d] sm:text-lg">
                  {siteConfig.name} unites dentistry, orthodontics, laboratory diagnostics,
                  general medicine, and Hijama therapy in one streamlined Sharjah clinic.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href="#book-visit"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-7 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#2cc4d3]/50 bg-[#eef9fb] px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#dff4f8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#008ca0]" />
                    <span>WhatsApp Desk</span>
                  </a>

                  <a
                    href={phoneHref}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 px-3 text-sm font-semibold text-[#4f667d] hover:text-[#0f366e]"
                  >
                    <Phone className="h-4 w-4 text-[#008ca0]" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#eaf1f6] pt-6">
                <div className="rounded-2xl bg-[#f7fafc] p-4">
                  <p className="font-display text-2xl font-bold text-[#0f366e] sm:text-3xl">
                    {doctors.length}+
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5d738a]">
                    Licensed Specialists
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f7fafc] p-4">
                  <p className="font-display text-2xl font-bold text-[#0f366e] sm:text-3xl">
                    10+
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5d738a]">
                    Direct Insurers
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f7fafc] p-4">
                  <p className="font-display text-2xl font-bold text-[#008ca0] sm:text-3xl">
                    1-Stop
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5d738a]">
                    Consult, Lab &amp; Care
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE SPECIALTY SPOTLIGHT */}
        <section className="bg-white py-16 sm:py-24">
          <div className="container-wide">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                  Clinical Focus
                </p>
                <h2 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-4xl">
                  Departments Designed Around Outcomes
                </h2>
              </div>
              <Link
                href="/departments"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f366e] hover:text-[#008ca0]"
              >
                <span>All departments</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {SPOTLIGHT_DEPARTMENTS.map((tab) => {
                const active = tab.id === currentSpotlight.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      active
                        ? 'bg-[#0f366e] text-white shadow-sm'
                        : 'border border-[#dde9ef] bg-[#f7fafc] text-[#4f667d] hover:border-[#2cc4d3] hover:text-[#0f366e]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={currentSpotlight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-5 grid gap-8 rounded-3xl border border-[#dde9ef] bg-[#f7fafc] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-wider text-[#008ca0] uppercase">
                  {currentSpotlight.label}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[#0f366e] sm:text-3xl">
                  {currentSpotlight.headline}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4f667d]">
                  {currentSpotlight.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={currentSpotlight.href}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0f366e] px-6 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <span>{currentSpotlight.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/book"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#dde9ef] bg-white px-5 text-sm font-semibold text-[#0f366e] hover:border-[#2cc4d3]"
                  >
                    <span>Schedule Consult</span>
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 lg:col-span-5">
                <p className="text-xs font-bold tracking-wider text-[#5d738a] uppercase">
                  What Patients Expect
                </p>
                <ul className="mt-4 space-y-3.5 text-sm font-medium text-[#0f2540]">
                  {currentSpotlight.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. SPECIALIST SHOWCASE */}
        <section id="doctors" className="border-t border-[#dde9ef] bg-[#f7fafc] py-16 sm:py-24">
          <div className="container-wide">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                  Medical Team
                </p>
                <h2 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-4xl">
                  Experienced Specialists
                </h2>
              </div>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f366e] hover:text-[#008ca0]"
              >
                <span>View all {doctors.length} specialists</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mobile-snap-row sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible lg:grid-cols-3">
              {doctors.slice(0, 6).map((doc, idx) => {
                const displayName = /^dr\.?\s+/i.test(doc.name) ? doc.name : `Dr. ${doc.name}`;
                const initials = doc.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2);
                const photoSrc = resolveDoctorPhoto(doc);
                const cardKey = doc.slug || `doc-${idx}`;
                const safeSlug = doc.slug || cleanDoctorKey(doc.name) || 'specialist';

                return (
                  <motion.article
                    key={cardKey}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: (idx % 3) * 0.06, ease: EASE }}
                    className={`group flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#dde9ef] bg-white sm:w-auto sm:max-w-none ${
                      idx === 0 ? 'lg:col-span-2 lg:flex-row' : ''
                    }`}
                  >
                    <Link
                      href={`/doctors/${safeSlug}`}
                      className={`relative overflow-hidden bg-[#eef7fa] ${
                        idx === 0
                          ? 'aspect-[4/5] lg:aspect-auto lg:w-1/2 lg:min-h-[340px]'
                          : 'aspect-[4/5]'
                      }`}
                    >
                      {!brokenPhotos[cardKey] && photoSrc ? (
                        <Image
                          src={photoSrc}
                          alt={`${displayName} — ${doc.title}`}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                          onError={() => markPhotoBroken(cardKey)}
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[#0f366e]/30">
                          {initials}
                        </div>
                      )}
                    </Link>

                    <div
                      className={`flex flex-1 flex-col justify-between p-5 ${
                        idx === 0 ? 'lg:p-8' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-xl font-bold text-[#0f366e]">
                              <Link href={`/doctors/${safeSlug}`} className="hover:text-[#008ca0]">
                                {displayName}
                              </Link>
                            </h3>
                            <p className="mt-0.5 text-xs font-semibold text-[#008ca0]">
                              {doc.title}
                            </p>
                          </div>
                          <span className="rounded-full bg-[#eef9fb] px-2.5 py-1 text-[11px] font-semibold text-[#0f366e] tabular-nums">
                            {doc.experience}+ yrs
                          </span>
                        </div>
                        {idx === 0 && (
                          <p className="mt-4 text-sm leading-relaxed text-[#4f667d]">
                            Focused on patient-first treatment planning, transparent clinical
                            communication, and long-term continuity of care at {siteConfig.name}.
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex gap-2 border-t border-[#eef4f8] pt-4">
                        <Link
                          href={`/doctors/${safeSlug}`}
                          className="flex min-h-[40px] flex-1 items-center justify-center rounded-xl border border-[#dde9ef] text-xs font-semibold text-[#0f366e] hover:bg-[#f7fafc]"
                        >
                          Profile
                        </Link>
                        <Link
                          href={`/book?doctor=${safeSlug}`}
                          className="flex min-h-[40px] flex-1 items-center justify-center rounded-xl bg-[#0f366e] text-xs font-semibold text-white hover:bg-[#17488e]"
                        >
                          Book Visit
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. INSURANCE MARQUEE & TRUST */}
        <section className="overflow-hidden border-t border-[#dde9ef] bg-white py-12">
          <div className="container-wide mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0f366e]">
              <div className="flex text-[#d97706]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>Direct Billing Across Leading UAE Insurance Networks</span>
            </div>
            <Link href="/insurance" className="text-xs font-semibold text-[#008ca0] hover:underline">
              Check coverage →
            </Link>
          </div>
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {[...INSURERS, ...INSURERS].map((insurer, i) => (
                <span
                  key={`${insurer}-${i}`}
                  className="rounded-lg border border-[#dde9ef] bg-[#f7fafc] px-4 py-2 text-sm font-semibold text-[#0f366e]"
                >
                  {insurer}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 5. APPOINTMENT REQUEST */}
        <section
          id="book-visit"
          className="border-t border-[#dde9ef] bg-[#0f366e] py-16 text-white sm:py-20"
        >
          <div className="container-wide">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-widest text-[#7ae3ed] uppercase">
                  Appointments
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
                  Schedule Your Visit
                </h2>
                <div className="mt-6 space-y-3.5 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2cc4d3]" />
                    <span>
                      {siteConfig.address.street}, {siteConfig.address.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#2cc4d3]" />
                    <span className="tabular-nums">
                      {siteConfig.days}: {siteConfig.time}
                    </span>
                  </div>
                  <a href={phoneHref} className="flex items-center gap-3 hover:text-white">
                    <Phone className="h-4 w-4 shrink-0 text-[#2cc4d3]" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleQuickBooking}
                  className="rounded-2xl bg-white p-6 text-[#0f2540] shadow-lg sm:p-7"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[#dde9ef] pb-3">
                    <h3 className="font-display text-lg font-bold text-[#0f366e]">
                      Request via WhatsApp
                    </h3>
                    <ShieldCheck className="h-5 w-5 text-[#008ca0]" />
                  </div>

                  <div className="space-y-3.5">
                    <select
                      aria-label="Department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                    >
                      <option>General &amp; Cosmetic Dentistry</option>
                      <option>Orthodontics &amp; Clear Aligners</option>
                      <option>Diagnostic Laboratory</option>
                      <option>Hijama Therapy</option>
                      <option>General Medicine</option>
                      <option>Women’s Health &amp; Ultrasound</option>
                    </select>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Patient name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f2540] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="+971 50 123 4567 *"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f2540] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-6 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#2cc4d3]" />
                      <span>Continue on WhatsApp</span>
                    </button>
                  </div>

                  {sentNote && (
                    <p role="status" className="mt-3 text-center text-xs font-semibold text-[#008ca0]">
                      {sentNote}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile sticky bar */}
        <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#dde9ef] bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#dde9ef] bg-[#f7fafc] text-xs font-semibold text-[#0f366e]"
            >
              <Phone className="h-4 w-4 text-[#008ca0]" />
              <span>Call</span>
            </a>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0f366e] text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#2cc4d3]" />
              <span>Book</span>
            </a>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema([{ name: 'Home', url: '/' }])),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageSchema) }}
        />
      </div>
    </SmoothScroll>
  );
}