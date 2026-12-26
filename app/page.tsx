'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { doctors } from '@/lib/doctors';

const SERVICES = [
  {
    index: '01',
    title: 'General & Cosmetic Dentistry',
    subtitle: 'Restorations, crowns, endodontics & smile aesthetics',
    slug: 'general-dentistry',
  },
  {
    index: '02',
    title: 'Orthodontics & Clear Aligners',
    subtitle: 'Braces, ceramic systems & discreet Invisalign care',
    slug: 'orthodontics',
  },
  {
    index: '03',
    title: 'Diagnostic Laboratory',
    subtitle: 'Preventive blood panels & comprehensive pathology',
    slug: 'laboratory-services',
  },
  {
    index: '04',
    title: 'Hijama Therapy',
    subtitle: 'Sterile clinical wet cupping in a serene suite',
    slug: 'hijama-therapy',
  },
  {
    index: '05',
    title: 'General Medicine',
    subtitle: 'Primary family care, checkups & preventive guidance',
    slug: 'general-medicine',
  },
  {
    index: '06',
    title: 'Preventive Wellness Packages',
    subtitle: 'Curated diagnostic profiles tailored to every stage',
    slug: 'health-packages',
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

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeService, setActiveService] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(SERVICES[0].title);
  const [sentNote, setSentNote] = useState('');

  // Global scroll progress hairline
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Hero subtle parallax
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to schedule a consultation.`
  );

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

  const leadDoctor = doctors[0];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white text-[#0f2540] antialiased">
        {/* Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#0f366e] via-[#2cc4d3] to-[#0f366e]"
          aria-hidden="true"
        />

        {/* 1. CINEMATIC UNCROWDED HERO */}
        <section
          ref={heroRef}
          className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-[#e6eff4] bg-[#fbfdfe]"
        >
          {/* Ambient drifting light */}
          <motion.div
            animate={{
              x: [0, 28, 0],
              y: [0, -22, 0],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#2cc4d3]/12 blur-[120px]"
            aria-hidden="true"
          />
          <motion.div
            animate={{
              x: [0, -20, 0],
              y: [0, 18, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-[-20%] left-[-5%] h-[500px] w-[500px] rounded-full bg-[#0f366e]/7 blur-[120px]"
            aria-hidden="true"
          />

          <div className="container-wide relative z-10 py-16 lg:py-20">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Masked Editorial Typography */}
              <motion.div
                style={{ y: heroTextY, opacity: heroOpacity }}
                className="lg:col-span-7"
              >
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
                  className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.26em] text-[#008ca0] uppercase"
                >
                  <span className="h-px w-8 bg-[#2cc4d3]" aria-hidden="true" />
                  <span>
                    {siteConfig.address.area}, {siteConfig.address.city}
                  </span>
                </motion.p>

                <h1 className="font-display text-[clamp(2.65rem,6vw,5.25rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[#0f366e]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
                    >
                      Clinical mastery.
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block text-gradient"
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.95, delay: 0.12, ease: EASE_CINEMATIC }}
                    >
                      Quietly delivered.
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.28, ease: EASE_CINEMATIC }}
                  className="mt-7 max-w-lg text-base leading-relaxed text-[#51667f] sm:text-lg"
                >
                  Specialist-led dentistry, orthodontics, diagnostics, and Hijama therapy inside a
                  calm, architectural medical house in Sharjah.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: EASE_CINEMATIC }}
                  className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center"
                >
                  <a
                    href="#book-visit"
                    className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#0f366e] px-8 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#164a96] hover:shadow-[0_18px_40px_-14px_rgba(15,54,110,0.45)]"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[#d6e4ec] bg-white px-7 text-sm font-semibold text-[#0f366e] transition-all duration-300 hover:border-[#2cc4d3] hover:text-[#008ca0]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0e8a5f]" aria-hidden="true" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#e2ecf2] pt-6 text-xs font-medium text-[#5c728a]"
                >
                  <span className="tabular-nums">Daily {siteConfig.time}</span>
                  <span className="h-1 w-1 rounded-full bg-[#2cc4d3]" aria-hidden="true" />
                  <span>{doctors.length} Resident Specialists</span>
                  <span className="h-1 w-1 rounded-full bg-[#2cc4d3]" aria-hidden="true" />
                  <span>Direct UAE Insurance</span>
                </motion.div>
              </motion.div>

              {/* Framed Editorial Lead Visual */}
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(12% 0% 0% 0% round 24px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
                transition={{ duration: 1.1, delay: 0.15, ease: EASE_CINEMATIC }}
                className="relative lg:col-span-5"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#eaf4f8] shadow-[0_32px_80px_-32px_rgba(15,54,110,0.28)]">
                  {leadDoctor?.image ? (
                    <motion.div style={{ scale: heroImageScale }} className="relative h-full w-full">
                      <Image
                        src={leadDoctor.image}
                        alt={`Dr. ${leadDoctor.name} — ${siteConfig.name}`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f366e] to-[#2cc4d3]" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f366e]/65 via-transparent to-transparent" />

                  <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between rounded-2xl border border-white/25 bg-white/15 p-4 text-white backdrop-blur-md">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#b8f0f6] uppercase">
                        Featured Specialist
                      </p>
                      <p className="font-display mt-0.5 text-lg font-semibold">
                        Dr. {leadDoctor?.name}
                      </p>
                      <p className="text-xs text-white/80">{leadDoctor?.title}</p>
                    </div>
                    <Link
                      href={`/doctors/${leadDoctor?.slug}`}
                      aria-label={`View profile for Dr. ${leadDoctor?.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0f366e] transition hover:scale-105 hover:bg-[#2cc4d3] hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. GALLERY-GRADE DOCTOR SHOWCASE */}
        <section id="doctors" className="bg-white py-20 sm:py-28 lg:py-36">
          <div className="container-wide">
            <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#e4edf2] pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.26em] text-[#008ca0] uppercase">
                  The Medical House
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#0f366e] sm:text-5xl">
                  Our Specialists
                </h2>
              </div>
              <Link
                href="/doctors"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
              >
                <span>View all {doctors.length} physicians</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="mobile-snap-row sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible lg:grid-cols-3 lg:gap-10">
              {doctors.slice(0, 6).map((doc, idx) => {
                const displayName = `Dr. ${doc.name}`;
                const initials = doc.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2);

                return (
                  <motion.article
                    key={doc.slug}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.85,
                      delay: (idx % 3) * 0.1,
                      ease: EASE_CINEMATIC,
                    }}
                    className="group flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none"
                  >
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#eef7fa]"
                    >
                      {doc.image ? (
                        <Image
                          src={doc.image}
                          alt={`${displayName} — ${doc.title} at ${siteConfig.name}`}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-all duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-[#0f366e]/25">
                          {initials}
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f366e]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="absolute right-4 bottom-4 left-4 flex translate-y-4 items-center justify-between rounded-2xl bg-white/95 px-4 py-3 opacity-0 backdrop-blur-md transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="text-xs font-semibold text-[#0f366e]">
                          View Full Profile
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#008ca0]" />
                      </div>
                    </Link>

                    <div className="mt-5 flex items-baseline justify-between gap-3 border-b border-[#eaf1f6] pb-4">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#0f366e]">
                          <Link
                            href={`/doctors/${doc.slug}`}
                            className="transition hover:text-[#008ca0]"
                          >
                            {displayName}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#008ca0]">
                          {doc.title}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-[#6c8299] tabular-nums">
                        {doc.experience}+ yrs
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. ARCHITECTURAL DEPARTMENT INDEX */}
        <section className="border-t border-[#e4edf2] bg-[#f7fafc] py-20 sm:py-28">
          <div className="container-wide">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.26em] text-[#008ca0] uppercase">
                  Disciplines
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#0f366e] sm:text-5xl">
                  Departments
                </h2>
              </div>
              <Link
                href="/departments"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
              >
                <span>Explore all specialties</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#dce8ef] border-t border-b border-[#dce8ef]">
              {SERVICES.map((item, idx) => {
                const isActive = activeService === idx;
                return (
                  <Link
                    key={item.slug}
                    href={`/departments/${item.slug}`}
                    onMouseEnter={() => setActiveService(idx)}
                    className="group relative flex flex-col justify-between gap-3 py-7 transition-colors duration-300 md:flex-row md:items-center md:py-9"
                  >
                    <div className="flex items-baseline gap-6 md:gap-10">
                      <span className="text-xs font-semibold text-[#008ca0] tabular-nums">
                        {item.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0f366e] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-6 pl-10 md:justify-end md:pl-0">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={`${item.slug}-${isActive}`}
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 1 }}
                          className="max-w-xs text-sm text-[#566e86] md:text-right"
                        >
                          {item.subtitle}
                        </motion.p>
                      </AnimatePresence>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d2e2eb] text-[#0f366e] transition-all duration-300 group-hover:border-[#0f366e] group-hover:bg-[#0f366e] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. INSURANCE MARQUEE */}
        <section className="overflow-hidden border-t border-[#e4edf2] bg-white py-14">
          <div className="container-wide mb-6 flex items-center justify-between">
            <p className="text-[11px] font-bold tracking-[0.24em] text-[#6b8197] uppercase">
              Direct Insurance Partners
            </p>
            <Link
              href="/insurance"
              className="text-xs font-semibold text-[#008ca0] hover:underline"
            >
              Coverage details →
            </Link>
          </div>
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 items-center gap-12 pr-12"
            >
              {[...INSURERS, ...INSURERS].map((insurer, i) => (
                <span
                  key={`${insurer}-${i}`}
                  className="font-display text-xl font-semibold tracking-tight text-[#0f366e]/40 transition hover:text-[#0f366e] sm:text-2xl"
                >
                  {insurer}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 5. CONCIERGE BOOKING BAND */}
        <section
          id="book-visit"
          className="relative overflow-hidden bg-[#0f366e] py-20 text-white sm:py-28"
        >
          <div
            className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#2cc4d3]/20 blur-[120px]"
            aria-hidden="true"
          />

          <div className="container-wide relative z-10">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-bold tracking-[0.26em] text-[#7ae3ed] uppercase">
                  Private Concierge
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                  Reserve your visit in Sharjah.
                </h2>
                <div className="mt-8 space-y-4 text-sm text-white/80">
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
                  <a
                    href={phoneHref}
                    className="flex items-center gap-3 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#2cc4d3]" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleQuickBooking}
                  className="rounded-3xl border border-white/15 bg-white p-6 text-[#0f2540] shadow-2xl sm:p-8"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-[#e4edf2] pb-4">
                    <h3 className="font-display text-xl font-semibold text-[#0f366e]">
                      Instant WhatsApp Request
                    </h3>
                    <ShieldCheck className="h-5 w-5 text-[#008ca0]" />
                  </div>

                  <div className="space-y-4">
                    <select
                      aria-label="Department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="min-h-[50px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.slug} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="min-h-[50px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="+971 50 123 4567 *"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="min-h-[50px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#0f366e] px-6 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#2cc4d3]" />
                      <span>Continue on WhatsApp</span>
                    </button>
                  </div>

                  {sentNote && (
                    <p
                      role="status"
                      className="mt-3 text-center text-xs font-semibold text-[#008ca0]"
                    >
                      {sentNote}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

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