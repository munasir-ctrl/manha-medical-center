'use client';

import { useMemo, useRef, useState } from 'react';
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
  Sparkles,
  Award,
  Stethoscope,
  CalendarCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { trackWhatsAppClick } from '@/components/whatsapp-tracker';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { doctors } from '@/lib/doctors';

const SHOWROOM_SERVICES = [
  {
    id: 'pedodontics',
    category: 'Pediatric Dentistry',
    title: 'Pedodontist',
    subtitle: 'Children & Adolescent Dental Care',
    description:
      'Gentle checkups, fluoride protection, fissure sealants, and restorative care tailored for children and teens.',
    photo: '/services/pedodontist-showroom.jpg',
    fallbackInitials: 'PD',
    badge: 'Pediatric Care',
    specs: ['Preventive checkups', 'Sealants & fluoride', 'Growth monitoring'],
    href: '/departments/pedodontics',
    bookHref: '/book?department=pedodontics',
  },
  {
    id: 'orthodontics',
    category: 'Dental & Jaw Alignment',
    title: 'Orthodontist',
    subtitle: 'Braces & Clear Aligners',
    description:
      'Clinical bite alignment using ceramic brackets, self-ligating systems, and custom clear aligner treatment plans.',
    photo: '/services/orthodontist-showroom.jpg',
    fallbackInitials: 'OR',
    badge: 'Ortho Specialist',
    specs: ['Clear aligners & ceramic', 'Crowding & bite care', 'Post-treatment retention'],
    href: '/departments/orthodontics',
    bookHref: '/book?department=orthodontics',
  },
  {
    id: 'hijama',
    category: 'Clinical Cupping',
    title: 'Hijama Therapy',
    subtitle: 'Sterile Therapeutic Cupping',
    description:
      'Single-use sterile clinical cupping performed by trained practitioners for circulation, muscle relief, and recovery.',
    photo: '/services/hijama-showroom.jpg',
    fallbackInitials: 'HJ',
    badge: 'Sterile Protocol',
    specs: ['Single-use sterile kits', 'Targeted recovery care', 'Guided aftercare'],
    href: '/departments/hijama-therapy',
    bookHref: '/book?department=hijama-therapy',
  },
];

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
    headline: 'Sterile clinical cupping in a calm setting.',
    summary:
      'Single-use sterile protocols supporting circulation, muscle recovery, and structured multi-session care plans.',
    highlights: [
      'Private, hygienic clinical rooms',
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
  'dr-dhanya': '/dr-dhanya.jpeg',
  'dhanya': '/dr-dhanya.jpeg',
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
  const [doctorFilter, setDoctorFilter] = useState<'all' | 'dental' | 'medical'>('all');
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

  const filteredDoctors = useMemo(() => {
    if (doctorFilter === 'all') return doctors;
    return doctors.filter((doc) => {
      const text = `${doc.title || ''} ${doc.specialty || ''}`.toLowerCase();
      const isDental =
        text.includes('dent') || text.includes('ortho') || text.includes('endo');
      return doctorFilter === 'dental' ? isDental : !isDental;
    });
  }, [doctorFilter]);

  const markPhotoBroken = (key: string) => {
    setBrokenPhotos((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const handleQuickBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    const message =
      `Hello ${siteConfig.name}, I would like to book an appointment:\n` +
      `• Department: ${department}\n` +
      (name.trim() ? `• Patient Name: ${name.trim()}\n` : '') +
      `• Phone: ${phone.trim()}`;
    const waUrl = getWhatsAppHref(message);
    trackWhatsAppClick(`Hero Booking Form - ${department}`, waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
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
      <div className="min-h-screen w-full overflow-x-clip bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Top Royal + Gold Scroll Bar */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="gold-ribbon-top fixed top-0 right-0 left-0 z-50 h-[3.5px] origin-left"
          aria-hidden="true"
        />

        {/* 1. ROYAL HERO WITH INTEGRATED BOOKING FORM */}
        <section
          ref={heroRef}
          id="book-visit"
          className="bg-royal-glow relative overflow-x-clip border-b border-[#e5d49c]/70"
        >
          <div className="container-wide relative z-10 py-5 sm:py-12 lg:py-16">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.5rem] p-4 sm:rounded-[2.25rem] sm:p-8 lg:p-10">
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
                aria-hidden="true"
              />

              <div className="grid items-center gap-6 sm:gap-9 lg:grid-cols-12">
                {/* Left: Brand & Value */}
                <div className="min-w-0 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/75 pb-3.5">
                    <span className="royal-gold-pill inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:px-4 sm:text-xs">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#b88f1d]" />
                      <span className="truncate">
                        {siteConfig.address.area}, {siteConfig.address.city}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#385b80] tabular-nums sm:text-xs">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#b88f1d]" />
                      <span>
                        {siteConfig.days} • {siteConfig.time}
                      </span>
                    </span>
                  </div>

                  <h1 className="font-display mt-4 max-w-3xl text-2xl font-extrabold leading-[1.12] tracking-tight text-[#04244d] sm:mt-6 sm:text-5xl lg:text-[3.4rem]">
                    Specialist Medical,{' '}
                    <span className="text-gradient">Dental &amp; Diagnostic</span> Care.
                  </h1>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#385b80] sm:mt-4 sm:text-lg">
                    {siteConfig.name} unites dentistry, orthodontics, laboratory diagnostics,
                    general medicine, and Hijama therapy in one clinic in Sharjah.
                  </p>

                  <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <a
                      href="#doctors"
                      className="bg-brand-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-[#f3d98b]/55 px-6 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(10,88,184,0.55)] transition-all hover:-translate-y-0.5 hover:brightness-110 sm:min-h-[52px] sm:w-auto sm:px-7"
                    >
                      <span>Meet Our Doctors</span>
                      <ArrowRight className="h-4 w-4 text-[#f5e29c]" />
                    </a>

                    <div className="grid grid-cols-1 gap-2 sm:flex sm:gap-3">
                      <a
                        href={directWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Hero WhatsApp Desk"
                        className="royal-gold-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold text-[#04244d] transition hover:-translate-y-0.5 hover:shadow-md sm:min-h-[52px] sm:px-6"
                      >
                        <MessageCircle className="h-4 w-4 text-[#0088d1]" />
                        <span>WhatsApp</span>
                      </a>

                      <a
                        href={phoneHref}
                        className="royal-gold-pill inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl px-3 text-xs font-bold text-[#04244d] transition hover:text-[#0a58b8] sm:border-0 sm:bg-transparent sm:px-3 sm:text-sm sm:text-[#385b80]"
                      >
                        <Phone className="h-4 w-4 text-[#b88f1d]" />
                        <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#e7d8a6]/75 pt-4 sm:mt-8 sm:gap-3 sm:pt-5">
                    <div className="royal-gold-pill min-w-0 rounded-xl p-2.5 text-center sm:rounded-2xl sm:p-4 sm:text-left">
                      <p className="font-display text-gradient text-lg font-extrabold sm:text-3xl">
                        {doctors.length}+
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight font-semibold text-[#385b80] sm:text-xs">
                        Specialists
                      </p>
                    </div>
                    <div className="royal-gold-pill min-w-0 rounded-xl p-2.5 text-center sm:rounded-2xl sm:p-4 sm:text-left">
                      <p className="font-display text-gradient text-lg font-extrabold sm:text-3xl">
                        10+
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight font-semibold text-[#385b80] sm:text-xs">
                        Insurers
                      </p>
                    </div>
                    <div className="royal-gold-pill min-w-0 rounded-xl p-2.5 text-center sm:rounded-2xl sm:p-4 sm:text-left">
                      <p className="font-display text-gradient text-lg font-extrabold sm:text-3xl">
                        1-Stop
                      </p>
                      <p className="mt-0.5 text-[10px] leading-tight font-semibold text-[#385b80] sm:text-xs">
                        Consult &amp; Lab
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Booking Form Inside Hero */}
                <div className="min-w-0 lg:col-span-5">
                  <form
                    onSubmit={handleQuickBooking}
                    className="royal-gold-dark relative overflow-hidden rounded-[1.5rem] p-4 text-white shadow-2xl sm:rounded-[2rem] sm:p-7"
                  >
                    <div className="mb-3.5 flex items-center justify-between border-b border-white/15 pb-3 sm:mb-5 sm:pb-4">
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest text-[#f5e29c] uppercase sm:text-[11px]">
                          <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
                          Clinic Reception
                        </span>
                        <h2 className="font-display mt-0.5 text-lg font-extrabold text-white sm:text-xl">
                          Book Appointment
                        </h2>
                      </div>
                      <ShieldCheck className="h-5 w-5 shrink-0 text-[#f5e29c] sm:h-6 sm:w-6" />
                    </div>

                    <div className="space-y-2.5 sm:space-y-3.5">
                      <div>
                        <label
                          htmlFor="hero-department"
                          className="mb-1 block text-[10px] font-bold tracking-wider text-sky-100 uppercase sm:text-[11px]"
                        >
                          Medical Department
                        </label>
                        <select
                          id="hero-department"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="min-h-[46px] w-full rounded-xl border border-[#f5e29c]/35 bg-[#041d3f]/90 px-3.5 text-base font-semibold text-white focus:border-[#f5e29c] focus:outline-none sm:min-h-[48px] sm:px-4 sm:text-sm"
                        >
                          <option>General &amp; Cosmetic Dentistry</option>
                          <option>Pedodontics (Pediatric Dentistry)</option>
                          <option>Orthodontics &amp; Clear Aligners</option>
                          <option>Hijama Therapy</option>
                          <option>Diagnostic Laboratory</option>
                          <option>General Medicine</option>
                          <option>Women’s Health &amp; Ultrasound</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-1 xl:grid-cols-2">
                        <input
                          type="text"
                          placeholder="Patient name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="min-h-[46px] w-full min-w-0 rounded-xl border border-white/20 bg-white/10 px-3.5 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:min-h-[48px] sm:px-4 sm:text-sm"
                        />
                        <input
                          type="tel"
                          required
                          placeholder="+971 50 123 4567 *"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="min-h-[46px] w-full min-w-0 rounded-xl border border-white/20 bg-white/10 px-3.5 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:min-h-[48px] sm:px-4 sm:text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-5 text-sm font-extrabold text-[#04244d] shadow-lg transition hover:brightness-105 sm:min-h-[52px]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#04244d]" />
                        <span>Book on WhatsApp</span>
                      </button>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2 border-t border-white/15 pt-3 text-[11px] text-sky-100/90 sm:text-xs">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f5e29c]" />
                      <span className="truncate">
                        {siteConfig.address.street}, {siteConfig.address.city}
                      </span>
                    </div>

                    {sentNote && (
                      <p
                        role="status"
                        className="mt-2.5 text-center text-xs font-bold text-[#f5e29c]"
                      >
                        {sentNote}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. UNIFIED MOBILE-FIRST DOCTORS GRID (NO LEAD CARD) */}
        <section
          id="doctors"
          className="bg-gradient-to-b from-[#edf7ff] via-[#f5fbff] to-white py-11 sm:py-24"
        >
          <div className="container-wide">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#0a68c7] uppercase sm:text-xs">
                  <Stethoscope className="h-3.5 w-3.5 text-[#d4af37]" />
                  Medical Professionals
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#04244d] sm:text-4xl">
                  Our Specialists
                </h2>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide sm:flex-wrap sm:gap-2">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'dental', label: 'Dental & Ortho' },
                    { id: 'medical', label: 'Medical' },
                  ] as const
                ).map((pill) => {
                  const active = doctorFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setDoctorFilter(pill.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:px-4 sm:py-2 ${
                        active
                          ? 'bg-brand-gradient border border-[#f3d98b]/60 text-white shadow-sm'
                          : 'royal-gold-pill text-[#385b80] hover:text-[#04244d]'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
                <Link
                  href="/doctors"
                  className="ml-auto inline-flex shrink-0 items-center gap-1 pl-2 text-xs font-bold text-[#0a58b8] hover:text-[#04244d] sm:ml-1"
                >
                  <span>All ({doctors.length})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d4af37]" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDoctors.slice(0, 8).map((doc, idx) => {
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
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.4, delay: (idx % 4) * 0.04, ease: EASE }}
                    className="royal-gold-pill card-hover group flex flex-col overflow-hidden rounded-2xl bg-white sm:rounded-3xl"
                  >
                    <Link
                      href={`/doctors/${safeSlug}`}
                      className="relative aspect-[4/4.4] overflow-hidden bg-gradient-to-br from-[#d9f0ff] to-[#edf8ff]"
                    >
                      {!brokenPhotos[cardKey] && photoSrc ? (
                        <Image
                          src={photoSrc}
                          alt={`${displayName} — ${doc.title}`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          onError={() => markPhotoBroken(cardKey)}
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xl font-extrabold text-[#04244d]/30 sm:text-2xl">
                          {initials}
                        </div>
                      )}
                      <span className="absolute top-2 right-2 rounded-full border border-[#d4af37]/70 bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-[#04244d] tabular-nums shadow-sm">
                        {doc.experience}+y
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                      <div>
                        <h3 className="font-display line-clamp-1 text-sm font-extrabold text-[#04244d] sm:text-base">
                          <Link href={`/doctors/${safeSlug}`} className="hover:text-[#0a68c7]">
                            {displayName}
                          </Link>
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-[11px] font-bold text-[#0088d1] sm:text-xs">
                          {doc.title}
                        </p>
                      </div>

                      <div className="mt-2.5 flex gap-1.5 border-t border-[#e7d8a6]/75 pt-2.5 sm:mt-3.5 sm:gap-2 sm:pt-3">
                        <Link
                          href={`/doctors/${safeSlug}`}
                          className="flex min-h-[38px] flex-1 items-center justify-center rounded-lg border border-[#b8dcf7] text-[11px] font-bold text-[#04244d] transition hover:bg-[#edf7ff] sm:min-h-[40px] sm:rounded-xl sm:text-xs"
                        >
                          Profile
                        </Link>
                        <Link
                          href={`/book?doctor=${safeSlug}`}
                          className="bg-brand-gradient flex min-h-[38px] flex-1 items-center justify-center rounded-lg border border-[#f3d98b]/40 text-[11px] font-bold text-white transition hover:brightness-110 sm:min-h-[40px] sm:rounded-xl sm:text-xs"
                        >
                          Book
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. SHOWROOM: PEDODONTIST, ORTHODONTIST & HIJAMA */}
        <section
          id="showroom"
          className="relative overflow-hidden bg-gradient-to-b from-[#041b3a] via-[#072b5c] to-[#041833] py-14 text-white sm:py-24"
        >
          <div
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#d4af37]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="container-wide relative z-10">
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#f5e29c]/20 pb-5 sm:mb-10 sm:pb-6 lg:flex-row lg:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.2em] text-[#f5e29c] uppercase sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  Key Medical Specialties
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  Pedodontist, Orthodontist &amp; Hijama
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-sky-100/85 sm:text-sm">
                Explore our core pediatric dental, orthodontic, and sterile cupping services with
                direct appointment booking.
              </p>
            </div>

            <div className="mobile-snap-row -mx-5 px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {SHOWROOM_SERVICES.map((item, idx) => {
                const photoKey = `showroom-${item.id}`;
                const isBroken = Boolean(brokenPhotos[photoKey]);

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                    className="royal-gold-dark group relative flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] sm:w-auto sm:max-w-none sm:rounded-[2rem]"
                  >
                    <div
                      className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 z-20 h-1"
                      aria-hidden="true"
                    />

                    <div className="relative aspect-[4/3.3] w-full overflow-hidden bg-gradient-to-b from-[#0b356e] to-[#041731] p-2.5 sm:p-3">
                      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#f5e29c]/35">
                        {!isBroken ? (
                          <Image
                            src={item.photo}
                            alt={`${item.title} — ${item.subtitle}`}
                            fill
                            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                            onError={() => markPhotoBroken(photoKey)}
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b3a78] to-[#041833] text-[#f5e29c]">
                            <span className="font-display text-3xl font-extrabold tracking-widest">
                              {item.fallbackInitials}
                            </span>
                            <span className="mt-1 text-[11px] font-semibold tracking-wider text-sky-100/75 uppercase">
                              {item.badge}
                            </span>
                          </div>
                        )}

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#031226]/90 via-[#031226]/35 to-transparent p-3 pt-10">
                          <span className="rounded-full border border-[#f5e29c]/50 bg-[#041b3a]/85 px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#f5e29c] uppercase backdrop-blur-sm">
                            {item.badge}
                          </span>
                        </div>
                      </div>

                      <div
                        className="mx-auto mt-2 h-[2px] w-4/5 rounded-full bg-gradient-to-r from-transparent via-[#f5e29c]/80 to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 pt-2 sm:p-6 sm:pt-2">
                      <div>
                        <p className="text-[10px] font-extrabold tracking-[0.18em] text-[#f5e29c] uppercase">
                          {item.category}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-extrabold text-white sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="text-xs font-bold text-[#7ceeff]">{item.subtitle}</p>
                        <p className="mt-2.5 text-xs leading-relaxed text-sky-100/85 sm:text-sm">
                          {item.description}
                        </p>

                        <ul className="mt-3.5 space-y-1.5 border-t border-white/15 pt-3 text-xs font-semibold text-sky-50">
                          {item.specs.map((spec) => (
                            <li key={spec} className="flex items-center gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#f5e29c]" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex gap-2 border-t border-[#f5e29c]/25 pt-3.5 sm:mt-5 sm:gap-2.5 sm:pt-4">
                        <Link
                          href={item.href}
                          className="flex min-h-[42px] flex-1 items-center justify-center gap-1 rounded-xl border border-[#f5e29c]/45 bg-white/10 text-xs font-bold text-white transition hover:bg-white/20 sm:min-h-[44px]"
                        >
                          <span>Explore</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#f5e29c]" />
                        </Link>
                        <Link
                          href={item.bookHref}
                          className="flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] text-xs font-extrabold text-[#04244d] transition hover:brightness-105 sm:min-h-[44px]"
                        >
                          Book
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="gold-hairline-divider" aria-hidden="true" />

        {/* 4. INTERACTIVE SPECIALTY SPOTLIGHT */}
        <section className="bg-white py-12 sm:py-24">
          <div className="container-wide">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#0a68c7] uppercase sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                  Clinical Focus
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[#04244d] sm:text-4xl">
                  Departments Designed Around Outcomes
                </h2>
              </div>
              <Link
                href="/departments"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a58b8] transition hover:text-[#04244d] sm:text-sm"
              >
                <span>All departments</span>
                <ArrowRight className="h-4 w-4 text-[#d4af37]" />
              </Link>
            </div>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-2 scrollbar-hide sm:mt-7 sm:gap-2.5">
              {SPOTLIGHT_DEPARTMENTS.map((tab) => {
                const active = tab.id === currentSpotlight.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                      active
                        ? 'bg-brand-gradient border border-[#f3d98b]/60 text-white shadow-[0_8px_22px_-6px_rgba(10,88,184,0.48)]'
                        : 'royal-gold-pill text-[#385b80] hover:text-[#04244d]'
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
              className="royal-gold-frame relative mt-5 grid gap-6 overflow-hidden rounded-[1.5rem] p-4 sm:mt-6 sm:gap-8 sm:rounded-[2.25rem] sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
                aria-hidden="true"
              />

              <div className="lg:col-span-7">
                <p className="text-[11px] font-extrabold tracking-wider text-[#b88f1d] uppercase sm:text-xs">
                  {currentSpotlight.label}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-extrabold text-[#04244d] sm:mt-2 sm:text-3xl">
                  {currentSpotlight.headline}
                </h3>
                <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#385b80] sm:mt-3 sm:text-base">
                  {currentSpotlight.summary}
                </p>
                <div className="mt-5 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                  <Link
                    href={currentSpotlight.href}
                    className="bg-brand-gradient inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 px-5 text-xs font-bold text-white shadow-md shadow-[#0a58b8]/25 transition hover:brightness-110 sm:min-h-[48px] sm:px-6 sm:text-sm"
                  >
                    <span>{currentSpotlight.cta}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f5e29c]" />
                  </Link>
                  <Link
                    href="/book"
                    className="royal-gold-pill inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold text-[#04244d] transition hover:shadow-sm sm:min-h-[48px] sm:text-sm"
                  >
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </div>

              <div className="royal-gold-pill rounded-2xl p-4 shadow-sm sm:p-6 lg:col-span-5">
                <p className="text-[11px] font-extrabold tracking-wider text-[#0a68c7] uppercase sm:text-xs">
                  What Patients Expect
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs font-semibold text-[#052042] sm:mt-4 sm:space-y-3 sm:text-sm">
                  {currentSpotlight.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. INSURANCE MARQUEE */}
        <section className="overflow-hidden border-t border-[#e7d8a6]/70 bg-[#f6fbff] py-10 sm:py-12">
          <div className="container-wide mb-4 flex flex-col justify-between gap-2 sm:mb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs font-bold text-[#04244d] sm:text-sm">
              <div className="flex text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                ))}
              </div>
              <span>Direct Billing Across Leading UAE Insurance Networks</span>
            </div>
            <Link href="/insurance" className="text-xs font-bold text-[#0a68c7] hover:underline">
              Check coverage →
            </Link>
          </div>
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
            >
              {[...INSURERS, ...INSURERS].map((insurer, i) => (
                <span
                  key={`${insurer}-${i}`}
                  className="royal-gold-pill rounded-xl px-4 py-2 text-xs font-bold text-[#04244d] shadow-sm sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  {insurer}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mobile sticky bar */}
        <div className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#e7d8a6]/80 bg-white/95 px-4 pt-2.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="royal-gold-pill flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-bold text-[#04244d]"
            >
              <Phone className="h-4 w-4 text-[#b88f1d]" />
              <span>Call</span>
            </a>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mobile Sticky WhatsApp Book"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" />
              <span>Book Appointment</span>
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