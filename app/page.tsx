'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Clock,
  Check,
  ShieldCheck,
  Stethoscope,
  SmilePlus,
  Activity,
  TestTube2,
  HeartPulse,
  Award,
} from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { doctors } from '@/lib/doctors';

const SERVICES = [
  {
    title: 'General & Cosmetic Dentistry',
    subtitle: 'Fillings, crowns, root canals & smile care',
    slug: 'general-dentistry',
    icon: SmilePlus,
  },
  {
    title: 'Orthodontics & Aligners',
    subtitle: 'Braces, ceramic brackets & alignment',
    slug: 'orthodontics',
    icon: Activity,
  },
  {
    title: 'Diagnostic Laboratory',
    subtitle: 'Pathology & blood panels with timely reports',
    slug: 'laboratory-services',
    icon: TestTube2,
  },
  {
    title: 'Hijama Therapy',
    subtitle: 'Sterile clinical wet cupping sessions',
    slug: 'hijama-therapy',
    icon: HeartPulse,
  },
  {
    title: 'General Medicine',
    subtitle: 'Family checkups, acute care & guidance',
    slug: 'general-medicine',
    icon: Stethoscope,
  },
  {
    title: 'Preventive Health Packages',
    subtitle: 'Curated wellness & screening profiles',
    slug: 'health-packages',
    icon: Award,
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

const EASE_LUXURY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(SERVICES[0].title);
  const [sentNote, setSentNote] = useState('');

  const phoneHref = getPhoneHref(siteConfig.phone);
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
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
    setSentNote('Opening WhatsApp with your booking details...');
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
    <div className="min-h-screen bg-white text-[#0f2540] antialiased">
      {/* 1. CALM, UNCROWDED HERO */}
      <section className="relative overflow-hidden bg-ambient-glow border-b border-[#dde9ef]">
        <div className="container-wide relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_LUXURY }}
              className="min-w-0 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2cc4d3]/30 bg-[#eef9fb] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0f366e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2cc4d3]" aria-hidden="true" />
                <span>
                  {siteConfig.address.area}, {siteConfig.address.city} • {siteConfig.days}
                </span>
              </div>

              <h1 className="font-display mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#0f366e] sm:text-5xl lg:text-[3.75rem]">
                Refined medical &amp; dental care,{' '}
                <span className="text-gradient">built around calm.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#51667f] sm:text-lg">
                At <strong className="font-semibold text-[#0f366e]">{siteConfig.name}</strong>,
                experienced specialists unite dentistry, orthodontics, diagnostic lab services, and
                Hijama therapy in a serene, modern Sharjah setting.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/book"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0f366e] px-7 text-sm font-semibold text-white shadow-lg shadow-[#0f366e]/15 transition-all hover:bg-[#17488e]"
                >
                  <span>Schedule Appointment</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#dde9ef] bg-white px-6 text-sm font-semibold text-[#0f366e] transition-all hover:border-[#2cc4d3] hover:bg-[#f4f9fb]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0e8a5f]" aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>

                <a
                  href={phoneHref}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 px-3 text-sm font-semibold text-[#51667f] transition-colors hover:text-[#0f366e]"
                >
                  <Phone className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 border-t border-[#dde9ef] pt-6 text-xs font-medium text-[#51667f] sm:grid-cols-3 sm:text-sm">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
                  <span>Appointments &amp; walk-ins</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
                  <span>Direct UAE insurance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
                  <span>Open daily {siteConfig.time}</span>
                </div>
              </div>
            </motion.div>

            {/* Minimal Floating Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_LUXURY }}
              className="min-w-0 lg:col-span-5"
            >
              <div className="rounded-3xl border border-[#dde9ef] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(15,54,110,0.18)] sm:p-8">
                <div className="flex items-start justify-between gap-3 border-b border-[#dde9ef] pb-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-[#008ca0] uppercase">
                      Instant Request
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-bold text-[#0f366e]">
                      Reserve Your Visit
                    </h2>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <form onSubmit={handleQuickBooking} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="homeDeptSelect"
                      className="block text-xs font-semibold tracking-wider text-[#51667f] uppercase"
                    >
                      Department
                    </label>
                    <select
                      id="homeDeptSelect"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] transition focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.slug} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="homePhoneInput"
                      className="block text-xs font-semibold tracking-wider text-[#51667f] uppercase"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="homePhoneInput"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] transition focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="homeNameInput"
                      className="block text-xs font-semibold tracking-wider text-[#51667f] uppercase"
                    >
                      Patient Name
                    </label>
                    <input
                      id="homeNameInput"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f4f9fb] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] transition focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#0f366e] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#17488e] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </button>
                </form>

                {sentNote ? (
                  <p role="status" className="mt-3 text-center text-xs font-semibold text-[#008ca0]">
                    {sentNote}
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-[#6e8298]">
                    {siteConfig.address.area}, {siteConfig.address.city} • Near Med7 Pharmacy
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL DOCTOR SHOWCASE (CENTERPIECE) */}
      <section className="section-pad bg-white">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 border-b border-[#dde9ef] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#008ca0] uppercase">
                Medical Team
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-4xl">
                Meet the specialists guiding your care
              </h2>
            </div>
            <Link
              href="/doctors"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
            >
              <span>View all {doctors.length} specialists</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mobile-snap-row mt-10 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible lg:grid-cols-4">
            {doctors.slice(0, 4).map((doc, idx) => {
              const displayName = `Dr. ${doc.name}`;
              const initials = doc.name
                .split(' ')
                .map((p) => p[0])
                .join('')
                .slice(0, 2);

              return (
                <motion.article
                  key={doc.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_LUXURY }}
                  className="group flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col sm:w-auto sm:max-w-none"
                >
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#eef7fa]"
                  >
                    {doc.image ? (
                      <Image
                        src={doc.image}
                        alt={`${displayName} - ${doc.title} at ${siteConfig.name}`}
                        fill
                        sizes="(max-width: 640px) 76vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-[#0f366e]/30">
                        {initials}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f366e]/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </Link>

                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="font-display text-lg font-bold text-[#0f366e]">
                      <Link href={`/doctors/${doc.slug}`} className="hover:text-[#008ca0]">
                        {displayName}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#008ca0]">{doc.title}</p>
                    <p className="mt-1.5 text-xs text-[#51667f]">
                      {doc.experience}+ Years Experience • {doc.specialty}
                    </p>

                    <div className="mt-4 flex items-center gap-3 pt-1">
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="text-xs font-semibold text-[#0f366e] underline-offset-4 hover:underline"
                      >
                        Profile
                      </Link>
                      <span className="h-3 w-px bg-[#dde9ef]" aria-hidden="true" />
                      <Link
                        href={`/book?doctor=${doc.slug}`}
                        className="text-xs font-semibold text-[#008ca0] transition hover:text-[#0f366e]"
                      >
                        Book Visit →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MINIMAL DEPARTMENTS */}
      <section className="section-pad border-t border-[#dde9ef] bg-[#f4f9fb]">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#008ca0] uppercase">
                Departments
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-4xl">
                Specialized care, thoughtfully delivered
              </h2>
            </div>
            <Link
              href="/departments"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0f366e] hover:text-[#008ca0]"
            >
              <span>All departments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_LUXURY }}
                >
                  <Link
                    href={`/departments/${item.slug}`}
                    className="card-hover group flex h-full flex-col justify-between rounded-2xl border border-[#dde9ef] bg-white p-6"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0] transition-colors duration-300 group-hover:bg-[#0f366e] group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="font-display mt-5 text-lg font-bold text-[#0f366e]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#51667f]">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#008ca0]">
                      <span>Explore specialty</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INSURANCE & VISIT CARD */}
      <section className="section-pad border-t border-[#dde9ef] bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#dde9ef] bg-[#f4f9fb] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-[#008ca0] uppercase">
                Insurance Network
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#0f366e] sm:text-3xl">
                Direct billing with leading UAE insurers
              </h2>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {INSURERS.map((insurer) => (
                  <span
                    key={insurer}
                    className="rounded-full border border-[#dde9ef] bg-white px-4 py-1.5 text-xs font-semibold text-[#0f366e]"
                  >
                    {insurer}
                  </span>
                ))}
              </div>
              <Link
                href="/insurance"
                className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#008ca0] hover:underline"
              >
                <span>Check coverage details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 lg:col-span-5">
              <h3 className="font-display text-lg font-bold text-[#0f366e]">Visit the Clinic</h3>
              <div className="mt-4 space-y-3 text-sm text-[#51667f]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
                  <span>
                    {siteConfig.address.street}, {siteConfig.address.city}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {siteConfig.days}: {siteConfig.time}
                  </span>
                </div>
              </div>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0f366e] px-5 text-sm font-semibold text-white transition hover:bg-[#17488e]"
              >
                <MessageCircle className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                <span>Get Directions / Book</span>
              </a>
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
  );
}