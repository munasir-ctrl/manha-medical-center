'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { doctors } from '@/lib/doctors';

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

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('General & Cosmetic Dentistry');
  const [sentNote, setSentNote] = useState('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '12%']);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1, 1.08]);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book a consultation.`
  );

  const leadDoctor = doctors[0];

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
      <div className="min-h-screen bg-white text-[#0f2540] antialiased pb-20 md:pb-0">
        {/* Razor-thin progress bar */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#2cc4d3] via-[#7cebf5] to-[#0f366e]"
          aria-hidden="true"
        />

        {/* 1. HIGH-CONTRAST FLAGSHIP HERO */}
        <section
          ref={heroRef}
          className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#07162b] text-white"
        >
          {/* Animated Aqua Aurora */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[#2cc4d3]/25 blur-[140px]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute bottom-[-25%] left-[-10%] h-[560px] w-[560px] rounded-full bg-[#134e9c]/40 blur-[140px]"
            aria-hidden="true"
          />
          {/* Subtle architectural grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
            aria-hidden="true"
          />

          <div className="container-wide relative z-10 py-16 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#2cc4d3]/35 bg-[#2cc4d3]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#9beff7] uppercase backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2cc4d3] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2cc4d3]" />
                  </span>
                  <span>
                    {siteConfig.address.area}, {siteConfig.address.city} • Open {siteConfig.time}
                  </span>
                </motion.div>

                <h1 className="font-display mt-7 text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1.01] font-semibold tracking-[-0.035em] text-white">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease: EASE }}
                    >
                      Modern care.
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block bg-gradient-to-r from-[#2cc4d3] via-[#8bf1fb] to-white bg-clip-text text-transparent"
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.95, delay: 0.12, ease: EASE }}
                    >
                      Unmistakable calm.
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
                  className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
                >
                  Specialist dentistry, orthodontics, diagnostic lab panels, and sterile Hijama
                  therapy—delivered under one roof with direct UAE insurance billing.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.36, ease: EASE }}
                  className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
                >
                  <a
                    href="#book-visit"
                    className="group inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-full bg-[#2cc4d3] px-8 text-sm font-bold text-[#07162b] shadow-[0_0_40px_-8px_rgba(44,196,211,0.6)] transition-all duration-300 hover:bg-[#5cdce8]"
                  >
                    <span>Book Your Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#2cc4d3]/60 hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2cc4d3]" />
                    <span>WhatsApp Desk</span>
                  </a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.55 }}
                  className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-7"
                >
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {doctors.length}+
                    </p>
                    <p className="mt-1 text-xs text-slate-400">Specialists</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">10+</p>
                    <p className="mt-1 text-xs text-slate-400">UAE Insurers</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">Daily</p>
                    <p className="mt-1 text-xs text-slate-400 tabular-nums">{siteConfig.time}</p>
                  </div>
                </motion.div>
              </div>

              {/* Right Spotlight Frame */}
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(14% 0% 0% 0% round 28px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
                transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
                className="relative lg:col-span-5"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#0e223d] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.65)]">
                  {leadDoctor?.image ? (
                    <motion.div
                      style={{ y: heroImgY, scale: heroImgScale }}
                      className="relative h-full w-full"
                    >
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

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07162b]/85 via-transparent to-transparent" />

                  <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-white/20 bg-[#07162b]/65 p-4 backdrop-blur-xl">
                    <div>
                      <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#2cc4d3] uppercase">
                        <Sparkles className="h-3 w-3" /> Lead Specialist
                      </p>
                      <p className="font-display mt-0.5 text-lg font-semibold text-white">
                        Dr. {leadDoctor?.name}
                      </p>
                      <p className="text-xs text-slate-300">{leadDoctor?.title}</p>
                    </div>
                    <Link
                      href={`/doctors/${leadDoctor?.slug}`}
                      aria-label={`View Dr. ${leadDoctor?.name}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2cc4d3] text-[#07162b] transition hover:scale-105 hover:bg-white"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. SIGNATURE BENTO GRID (SELLS EVERY CORE SERVICE) */}
        <section className="bg-white py-20 sm:py-28">
          <div className="container-wide">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#008ca0] uppercase">
                  Signature Care
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#0f366e] sm:text-5xl">
                  Built for real results, not waiting rooms.
                </h2>
              </div>
              <Link
                href="/departments"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
              >
                <span>All departments</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Large Hero Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl bg-[#0f366e] p-8 text-white md:col-span-7 md:p-10"
              >
                <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-[#2cc4d3]/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#7ae3ed] uppercase">
                  01 / Dentistry &amp; Orthodontics
                </p>
                <h3 className="font-display mt-4 max-w-md text-3xl font-semibold leading-tight">
                  Precision smiles with braces, clear aligners &amp; gentle restorations.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                  From tooth-colored fillings and root canal therapy to ceramic braces and discreet
                  Invisalign plans led by specialist orthodontists.
                </p>
                <Link
                  href="/departments/orthodontics"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0f366e] transition hover:bg-[#2cc4d3]"
                >
                  <span>Explore Dental &amp; Ortho</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                className="group flex flex-col justify-between rounded-3xl border border-[#dce8ef] bg-[#f3fafc] p-8 md:col-span-5"
              >
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#008ca0] uppercase">
                    02 / Diagnostic Lab
                  </p>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#0f366e]">
                    Preventive wellness panels with fast, accurate reporting.
                  </h3>
                  <ul className="mt-5 space-y-2 text-sm text-[#4e657d]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2cc4d3]" /> CBC, Diabetes (HbA1c) &amp;
                      Lipid
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2cc4d3]" /> Full Thyroid, Vitamin D &amp;
                      B12
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2cc4d3]" /> Liver &amp; Kidney Function
                    </li>
                  </ul>
                </div>
                <Link
                  href="/health-packages"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0f366e] transition group-hover:text-[#008ca0]"
                >
                  <span>View Wellness Panels</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* Bottom 3 Compact Cards */}
              {[
                {
                  num: '03 / Hijama Therapy',
                  title: 'Sterile Clinical Cupping',
                  desc: 'Single-use sterile wet cupping sessions in a calm, private suite.',
                  href: '/departments/hijama-therapy',
                },
                {
                  num: '04 / General Medicine',
                  title: 'Everyday Family Care',
                  desc: 'Thoughtful checkups, acute illness management & preventive guidance.',
                  href: '/departments/general-medicine',
                },
                {
                  num: '05 / Women’s Health',
                  title: 'Consultation & Ultrasound',
                  desc: 'Dedicated specialist care with on-site diagnostic ultrasound screening.',
                  href: '/departments',
                },
              ].map((card, i) => (
                <motion.div
                  key={card.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="md:col-span-4"
                >
                  <Link
                    href={card.href}
                    className="group flex h-full flex-col justify-between rounded-3xl border border-[#e0ebf1] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2cc4d3] hover:shadow-[0_24px_50px_-24px_rgba(15,54,110,0.18)]"
                  >
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.18em] text-[#008ca0] uppercase">
                        {card.num}
                      </p>
                      <h3 className="font-display mt-3 text-xl font-semibold text-[#0f366e]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#556d85]">{card.desc}</p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#0f366e] group-hover:text-[#008ca0]">
                      <span>Learn more</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. EDITORIAL DOCTOR GALLERY */}
        <section id="doctors" className="border-t border-[#e4edf2] bg-[#f7fafc] py-20 sm:py-28">
          <div className="container-wide">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#008ca0] uppercase">
                  Clinical Team
                </p>
                <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#0f366e] sm:text-5xl">
                  Meet our specialists
                </h2>
              </div>
              <Link
                href="/doctors"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0f366e] hover:text-[#008ca0]"
              >
                <span>View all {doctors.length} physicians</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mobile-snap-row sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible lg:grid-cols-3">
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
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.75, delay: (idx % 3) * 0.08, ease: EASE }}
                    className="group flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none"
                  >
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#e8f3f7]"
                    >
                      {doc.image ? (
                        <Image
                          src={doc.image}
                          alt={`${displayName} — ${doc.title}`}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-[#0f366e]/25">
                          {initials}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07162b]/65 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="absolute right-4 bottom-4 left-4 flex translate-y-3 items-center justify-between rounded-2xl bg-white/95 px-4 py-3 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="text-xs font-bold text-[#0f366e]">Book with Doctor</span>
                        <ArrowUpRight className="h-4 w-4 text-[#008ca0]" />
                      </div>
                    </Link>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#0f366e]">
                          <Link href={`/doctors/${doc.slug}`} className="hover:text-[#008ca0]">
                            {displayName}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#008ca0]">{doc.title}</p>
                      </div>
                      <span className="text-xs font-medium text-[#6b8197] tabular-nums">
                        {doc.experience}+ yrs
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. SOCIAL PROOF & INSURANCE MARQUEE */}
        <section className="overflow-hidden border-t border-[#e4edf2] bg-white py-16">
          <div className="container-wide mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0f366e]">
              <div className="flex text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>Trusted by families across Sharjah</span>
            </div>
            <Link href="/insurance" className="text-xs font-bold text-[#008ca0] hover:underline">
              View accepted insurance networks →
            </Link>
          </div>
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 items-center gap-14 pr-14"
            >
              {[...INSURERS, ...INSURERS].map((insurer, i) => (
                <span
                  key={`${insurer}-${i}`}
                  className="font-display text-xl font-semibold text-[#0f366e]/35 transition hover:text-[#0f366e] sm:text-2xl"
                >
                  {insurer}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 5. DARK CONCIERGE CONVERSION BAND */}
        <section
          id="book-visit"
          className="relative overflow-hidden bg-[#07162b] py-20 text-white sm:py-28"
        >
          <div className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#2cc4d3]/20 blur-[120px]" />
          <div className="container-wide relative z-10">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-bold tracking-[0.24em] text-[#2cc4d3] uppercase">
                  Direct Booking
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                  Ready to visit {siteConfig.name}?
                </h2>
                <div className="mt-8 space-y-4 text-sm text-slate-300">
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
                      <option>General &amp; Cosmetic Dentistry</option>
                      <option>Orthodontics &amp; Clear Aligners</option>
                      <option>Diagnostic Laboratory</option>
                      <option>Hijama Therapy</option>
                      <option>General Medicine</option>
                      <option>Women’s Health &amp; Ultrasound</option>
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
                      className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#0f366e] px-6 text-sm font-bold text-white transition hover:bg-[#17488e]"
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

        {/* STICKY MOBILE CONCIERGE BAR */}
        <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#dce8ef] bg-white/90 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="grid grid-cols-2 gap-3">
            <a
              href={phoneHref}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0f366e]/15 bg-[#f4f9fb] text-xs font-bold text-[#0f366e]"
            >
              <Phone className="h-4 w-4 text-[#008ca0]" />
              <span>Call Clinic</span>
            </a>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0f366e] text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#2cc4d3]" />
              <span>WhatsApp Book</span>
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