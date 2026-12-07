'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  ChevronRight,
  TestTube2,
  SmilePlus,
  Activity,
  HeartPulse,
  User,
  Send,
  MapPin,
  Clock,
  Stethoscope,
  Award,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

const quickTriageItems = [
  {
    name: 'General Dentistry',
    note: 'Fillings, crowns & hygiene',
    slug: 'general-dentistry',
    icon: SmilePlus,
  },
  {
    name: 'Orthodontics',
    note: 'Braces & clear aligners',
    slug: 'orthodontics',
    icon: Activity,
  },
  {
    name: 'Laboratory',
    note: 'Pathology & blood panels',
    slug: 'laboratory-services',
    icon: TestTube2,
  },
  {
    name: 'Hijama Therapy',
    note: 'Sterile wet cupping care',
    slug: 'hijama-therapy',
    icon: HeartPulse,
  },
  {
    name: 'General Medicine',
    note: 'Family & acute care',
    slug: 'general-medicine',
    icon: Stethoscope,
  },
];

const featuredDoctors = [
  {
    name: 'Dr. Sheha Beegum',
    specialty: 'GP Dentist',
    qualification: 'Bachelor of Dental Surgery (BDS)',
    experience: '8+ Years Experience',
    slug: 'sheha-beegum',
  },
  {
    name: 'Dr. Aiswarya Shajeev',
    specialty: 'General Dentist',
    qualification: 'Bachelor of Dental Surgery (BDS)',
    experience: '8+ Years Experience',
    slug: 'aiswarya-shajeev',
  },
];

const departmentsList = [
  {
    title: 'General & Advanced Dentistry',
    description:
      'Complete dental care including root canals, cosmetic veneers, crowns, and pediatric dental hygiene.',
    icon: SmilePlus,
    slug: 'general-dentistry',
  },
  {
    title: 'Orthodontics & Facial Aesthetics',
    description:
      'Precision tooth alignment with metal braces, ceramic brackets, and clear aligners.',
    icon: Activity,
    slug: 'orthodontics',
  },
  {
    title: 'Diagnostic Laboratory',
    description:
      'Accurate pathology and blood testing services with clear, timely results reporting.',
    icon: TestTube2,
    slug: 'laboratory-services',
  },
  {
    title: 'Traditional Hijama Therapy',
    description:
      'Certified therapeutic wet cupping sessions performed under strict sterile clinical protocols.',
    icon: HeartPulse,
    slug: 'hijama-therapy',
  },
  {
    title: 'General Medicine & Family Care',
    description:
      'Thoughtful primary care, checkups, and everyday medical guidance for individuals and families.',
    icon: Stethoscope,
    slug: 'general-medicine',
  },
  {
    title: 'Preventive Health Packages',
    description:
      'Structured wellness profiles designed for early screening, baseline labs, and peace of mind.',
    icon: Award,
    slug: 'health-packages',
  },
];

const insuranceProviders = [
  'Nextcare',
  'NAS',
  'Neuron',
  'Ecare',
  'E-Claims',
  'Riayati',
  'SAICO',
  'Inayah',
  'NGI',
  'Lifeline',
  'FMC',
];

export default function HomePage() {
  const { t } = useLanguage();
  void t;

  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [selectedService, setSelectedService] = useState('General Consultation');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanPhone = contactNumber.trim();
    if (!cleanName || !cleanPhone) return;

    setIsSubmitting(true);

    const whatsappMessage =
      `Hello ${siteConfig.name}, I would like to book an appointment.\n\n` +
      `*Name:* ${cleanName}\n` +
      `*Phone:* ${cleanPhone}\n` +
      `*Service:* ${selectedService}`;
    const whatsappUrl = getWhatsAppHref(whatsappMessage);

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitting(false);
      setFeedbackMessage('Opening WhatsApp with your care coordinator...');
      setTimeout(() => setFeedbackMessage(''), 5000);
    }, 300);
  };

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: `${siteConfig.name} — Multi-Specialty Clinic in ${siteConfig.address.area}, ${siteConfig.address.city}`,
    description: siteConfig.description,
    url: absoluteUrl('/'),
    about: {
      '@id': `${absoluteUrl('/')}#clinic`,
    },
    isPartOf: {
      '@id': `${absoluteUrl('/')}#website`,
    },
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F6F9FC] text-[#172B4D] antialiased selection:bg-[#0096C7]/15 selection:text-[#172B4D]">
      {/* 1. EDITORIAL HERO WITH INSTANT BOOKING CARD */}
      <section className="relative overflow-x-clip border-b border-[#172B4D]/10 bg-[#13294B] text-white">
        <div
          className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#00B4D8]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#38BDF8]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 py-10 sm:py-16 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/95 backdrop-blur-md">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                <span>
                  {siteConfig.address.area}, {siteConfig.address.city}
                </span>
                <span className="text-white/40" aria-hidden="true">
                  •
                </span>
                <span className="tabular-nums">
                  {siteConfig.days} ({siteConfig.time})
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.5rem]">
                Calm, modern medical &amp; dental care for{' '}
                <span className="text-[#5CE1E6]">your whole family.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 text-pretty sm:mt-5 sm:text-lg">
                At <strong className="font-semibold text-white">{siteConfig.name}</strong>{' '}
                (formerly Wellcare Medical Center) in {siteConfig.address.area},{' '}
                {siteConfig.address.city}, qualified specialists bring together dentistry,
                orthodontics, diagnostic lab testing, and Hijama therapy under one roof.
              </p>

              {/* Quick Action Strip */}
              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/book"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#00A8CC] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#00A8CC]/25 transition-all hover:bg-[#0093B2] active:scale-[0.99] sm:w-auto"
                >
                  <span>Full Appointment Scheduler</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href={getPhoneHref(siteConfig.phone)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 active:scale-[0.99] sm:w-auto"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#5CE1E6]" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                </a>

                <a
                  href={getWhatsAppHref(
                    `Hello ${siteConfig.name}, I would like to book an appointment.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-transparent px-4 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.99] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>

              {/* Trust Highlights */}
              <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 text-xs text-white/80 sm:grid-cols-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5CE1E6]" aria-hidden="true" />
                  <span>Walk-ins &amp; scheduled visits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5CE1E6]" aria-hidden="true" />
                  <span>Major UAE insurance networks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5CE1E6]" aria-hidden="true" />
                  <span>Ground-floor Muwailah access</span>
                </div>
              </div>
            </div>

            {/* Right Booking Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white p-5 text-[#172B4D] shadow-2xl sm:p-7">
                <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#172B4D]/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0088A8]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fast Care Request</span>
                    </span>
                    <h2 className="font-display mt-1 text-xl font-bold text-[#172B4D] sm:text-2xl">
                      Book via WhatsApp
                    </h2>
                  </div>
                  <ShieldCheck
                    className="h-6 w-6 shrink-0 text-[#0088A8]"
                    aria-hidden="true"
                  />
                </div>

                <form onSubmit={handleQuickSubmit} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="heroFullName"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/75"
                    >
                      Patient Name
                    </label>
                    <div className="relative">
                      <span
                        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#172B4D]/45"
                        aria-hidden="true"
                      >
                        <User className="h-4 w-4" />
                      </span>
                      <input
                        id="heroFullName"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#172B4D]/15 bg-[#F6F9FC] pr-4 pl-10 text-base font-medium text-[#172B4D] transition-all placeholder:text-[#172B4D]/40 focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="heroContactNumber"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/75"
                    >
                      Mobile Number
                    </label>
                    <div className="relative">
                      <span
                        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#172B4D]/45"
                        aria-hidden="true"
                      >
                        <Phone className="h-4 w-4" />
                      </span>
                      <input
                        id="heroContactNumber"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        placeholder="+971 50 123 4567"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#172B4D]/15 bg-[#F6F9FC] pr-4 pl-10 text-base font-medium text-[#172B4D] transition-all placeholder:text-[#172B4D]/40 focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="heroServiceSelect"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#172B4D]/75"
                    >
                      Department or Service
                    </label>
                    <select
                      id="heroServiceSelect"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="min-h-[48px] w-full rounded-xl border border-[#172B4D]/15 bg-[#F6F9FC] px-4 text-base font-medium text-[#172B4D] transition-all focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                    >
                      <option value="General Consultation">General Consultation</option>
                      <option value="Advanced Dentistry">Advanced Dentistry</option>
                      <option value="Orthodontic Care">Orthodontic Care</option>
                      <option value="Diagnostic Laboratory">Diagnostic Laboratory</option>
                      <option value="Hijama Therapy">Hijama Therapy</option>
                      <option value="Preventive Health Package">Preventive Health Package</option>
                    </select>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="min-h-[48px] w-full rounded-xl bg-[#13294B] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1D3B6B] active:scale-[0.99] disabled:opacity-50"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span>{isSubmitting ? 'Preparing Chat...' : 'Continue to WhatsApp'}</span>
                      <Send className="h-4 w-4 text-[#5CE1E6]" aria-hidden="true" />
                    </span>
                  </Button>
                </form>

                {feedbackMessage ? (
                  <p
                    role="status"
                    className="mt-3 text-center text-xs font-medium text-[#0088A8]"
                  >
                    {feedbackMessage}
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-[#172B4D]/60">
                    Open {siteConfig.days} • {siteConfig.time} • Near Med7 Pharmacy
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* QUICK TRIAGE BAR */}
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md sm:mt-10 sm:rounded-3xl sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2 px-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white/90">
                Quick Department Triage
              </h2>
              <Link
                href="/departments"
                className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#5CE1E6] hover:underline"
              >
                <span>All Departments</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mobile-snap-row -mx-1 px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
              {quickTriageItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.slug}
                    href={`/departments/${item.slug}`}
                    className="group flex min-h-[48px] min-w-[164px] shrink-0 snap-start items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 text-left transition-all hover:border-[#5CE1E6]/50 hover:bg-white/15 active:scale-[0.99] sm:min-w-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00A8CC]/20 text-[#5CE1E6]">
                      <ItemIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">{item.name}</div>
                      <div className="truncate text-[11px] text-white/70">{item.note}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. METRICS STRIP */}
      <section className="border-b border-[#172B4D]/10 bg-white py-7 sm:py-9">
        <div className="container-wide">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              { value: '10+', label: 'Specialists & Clinicians' },
              { value: '10K+', label: 'Patient Visits Served' },
              { value: '30+', label: 'Insurance Networks' },
              { value: siteConfig.time, label: `Open ${siteConfig.days}` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#172B4D]/10 bg-[#F6F9FC] px-4 py-4 text-center sm:px-5"
              >
                <div className="font-display text-lg font-bold tabular-nums text-[#13294B] sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#172B4D]/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPECIALIZED DEPARTMENTS */}
      <section className="py-12 sm:py-20">
        <div className="container-wide">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0088A8]">
                Clinical Specialties
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#13294B] sm:text-4xl">
                Comprehensive care under one roof
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
                Focused clinical services designed around comfort, clear communication, and timely
                care in {siteConfig.address.area}, {siteConfig.address.city}.
              </p>
            </div>
            <Link
              href="/departments"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#13294B] transition-colors hover:text-[#0088A8]"
            >
              <span>Explore all departments</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mobile-snap-row md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {departmentsList.map((dept) => {
              const DeptIcon = dept.icon;
              return (
                <article
                  key={dept.slug}
                  className="group flex min-w-[82vw] max-w-[360px] snap-center flex-col justify-between rounded-3xl border border-[#172B4D]/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0088A8]/40 hover:shadow-lg sm:p-7 md:min-w-0 md:max-w-none"
                >
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4F9] text-[#0088A8] transition-colors group-hover:bg-[#13294B] group-hover:text-white">
                      <DeptIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#13294B] sm:text-xl">
                      {dept.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75">
                      {dept.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#172B4D]/10 pt-4">
                    <Link
                      href={`/departments/${dept.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#13294B] transition-colors group-hover:text-[#0088A8]"
                    >
                      <span>View Department</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-3 text-center text-xs text-[#172B4D]/60 md:hidden">
            Swipe horizontally to view all departments →
          </p>
        </div>
      </section>

      {/* 4. FEATURED DOCTORS */}
      <section className="border-y border-[#172B4D]/10 bg-white py-12 sm:py-20">
        <div className="container-wide">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0088A8]">
                Medical &amp; Dental Team
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#13294B] sm:text-4xl">
                Meet our specialists
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#13294B] transition-colors hover:text-[#0088A8]"
            >
              <span>Browse full doctor directory</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
            {featuredDoctors.map((doc) => (
              <div
                key={doc.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#172B4D]/10 bg-[#F6F9FC] p-6 transition-colors hover:border-[#0088A8]/40 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#13294B] text-[#5CE1E6]">
                      <Stethoscope className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold tabular-nums text-[#13294B] shadow-xs">
                      {doc.experience}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#13294B]">{doc.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#0088A8]">
                    {doc.specialty}
                  </p>
                  <p className="mt-2 text-sm text-[#172B4D]/75">{doc.qualification}</p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-[#172B4D]/15 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#13294B] transition-colors hover:bg-[#13294B] hover:text-white"
                  >
                    View Profile
                  </Link>
                  <Link
                    href={`/book?doctor=${doc.slug}`}
                    className="flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#13294B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1D3B6B]"
                  >
                    Book Visit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INSURANCE NETWORKS */}
      <section className="py-12 sm:py-16">
        <div className="container-wide">
          <div className="rounded-3xl border border-[#172B4D]/10 bg-white p-6 shadow-sm sm:p-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0088A8]">
                Direct Coverage &amp; Claims
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-bold text-[#13294B] sm:text-3xl">
                Accepted Insurance Providers
              </h2>
              <p className="mt-2 text-sm text-[#172B4D]/75">
                Check coverage before your visit or bring your Emirates ID and insurance card to
                reception.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3">
              {insuranceProviders.map((insurer) => (
                <span
                  key={insurer}
                  className="rounded-xl border border-[#172B4D]/10 bg-[#F6F9FC] px-4 py-2 text-xs font-semibold text-[#13294B] sm:text-sm"
                >
                  {insurer}
                </span>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/insurance"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0088A8] hover:underline"
              >
                <span>View full insurance &amp; coverage details</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOCATION & CALLBACK */}
      <section className="border-t border-[#172B4D]/10 bg-white py-12 sm:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0088A8]">
                Location &amp; Hours
              </span>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#13294B] sm:text-4xl">
                Visit {siteConfig.name} in {siteConfig.address.area}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/75 sm:text-base">
                Convenient ground-floor access near Med7 Pharmacy and opposite Nesto Hypermarket in{' '}
                {siteConfig.address.area}, {siteConfig.address.city}.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-4 rounded-2xl border border-[#172B4D]/10 bg-[#F6F9FC] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0088A8] shadow-xs">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#13294B]">Clinic Address</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#172B4D]/75 sm:text-sm">
                      {siteConfig.address.street}, {siteConfig.address.city},{' '}
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#172B4D]/10 bg-[#F6F9FC] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0088A8] shadow-xs">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#13294B]">Working Hours</h3>
                    <p className="mt-0.5 text-xs tabular-nums text-[#172B4D]/75 sm:text-sm">
                      {siteConfig.days}: {siteConfig.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#172B4D]/10 bg-[#F6F9FC] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0088A8] shadow-xs">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#13294B]">Phone &amp; WhatsApp</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
                      <a
                        href={getPhoneHref(siteConfig.phone)}
                        className="inline-flex min-h-[40px] items-center font-semibold text-[#13294B] hover:text-[#0088A8] hover:underline"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                      <a
                        href={getWhatsAppHref(
                          `Hello ${siteConfig.name}, I would like to inquire about an appointment.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center font-semibold text-[#0088A8] hover:underline"
                      >
                        WhatsApp: {siteConfig.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-3xl border border-[#172B4D]/10 bg-[#13294B] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
              <h3 className="font-display text-xl font-bold sm:text-2xl">Request a Callback</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Share your name and number and we will connect you with our front-desk team during
                clinic hours ({siteConfig.days}, {siteConfig.time}).
              </p>

              <form onSubmit={handleQuickSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="callbackName"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                  >
                    Full Name
                  </label>
                  <input
                    id="callbackName"
                    type="text"
                    name="callbackName"
                    autoComplete="name"
                    required
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-[#5CE1E6] focus:ring-2 focus:ring-[#5CE1E6]/30 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="callbackPhone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
                  >
                    Contact Number
                  </label>
                  <input
                    id="callbackPhone"
                    type="tel"
                    name="callbackPhone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    placeholder="+971 XX XXX XXXX"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-[#5CE1E6] focus:ring-2 focus:ring-[#5CE1E6]/30 focus:outline-none sm:text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] w-full rounded-xl bg-[#00A8CC] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-[#0093B2] active:scale-[0.99]"
                >
                  {isSubmitting ? 'Submitting...' : 'Request Callback'}
                </Button>

                {feedbackMessage && (
                  <p role="status" className="text-center text-xs font-medium text-[#5CE1E6]">
                    {feedbackMessage}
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeSchema) }}
      />
    </div>
  );
}