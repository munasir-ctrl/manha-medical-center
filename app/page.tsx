'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

const quickTriageItems = [
  { name: 'General Dentistry', slug: 'general-dentistry', icon: SmilePlus },
  { name: 'Dental Care', slug: 'dental-care', icon: Sparkles },
  { name: 'Laboratory', slug: 'laboratory-services', icon: TestTube2 },
  { name: 'Orthodontics', slug: 'orthodontics', icon: Activity },
  { name: 'Hijama Therapy', slug: 'hijama-therapy', icon: HeartPulse },
];

const featuredDoctors = [
  {
    name: 'Dr. Sheha Beegum',
    specialty: 'GP Dentist',
    qualification: 'Bachelor of Dental Surgery (BDS)',
    experience: '8+ Years Experience',
  },
  {
    name: 'Dr. Aiswarya Shajeev',
    specialty: 'General Dentist',
    qualification: 'Bachelor of Dental Surgery (BDS)',
    experience: '8+ Years Experience',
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
      'Advanced alignment treatments with metal braces, ceramic brackets, and invisible clear aligners.',
    icon: Activity,
    slug: 'orthodontics',
  },
  {
    title: 'Diagnostic Laboratory',
    description:
      'Precise pathology and blood testing services with rapid digital results reporting.',
    icon: TestTube2,
    slug: 'laboratory-services',
  },
  {
    title: 'Traditional Hijama Therapy',
    description:
      'Certified therapeutic wet cupping sessions performed under strict sterile clinical guidelines.',
    icon: HeartPulse,
    slug: 'hijama-therapy',
  },
  {
    title: 'General Medicine & Pediatrics',
    description:
      'Comprehensive acute and chronic care management for patients of all ages, ensuring holistic family wellness.',
    icon: Stethoscope,
    slug: 'general-medicine',
  },
  {
    title: 'Preventive Health Packages',
    description:
      'Tailored wellness checkup profiles designed for early detection, vital tracking, and nutritional guidance.',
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
      setFeedbackMessage('Redirecting securely to your dedicated care concierge...');
      setTimeout(() => setFeedbackMessage(''), 5000);
    }, 350);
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
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F8FAFC] text-[#2B5488] antialiased selection:bg-[#00B4D8]/20 selection:text-[#2B5488]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-x-clip bg-gradient-to-b from-[#2B5488] via-[#1E3A60] to-[#2B5488] pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-24">
        {/* Lightweight radial glow (GPU-friendly on phones) */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#00B4D8]/15 blur-3xl sm:h-[520px] sm:w-[520px]"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            {/* Signature Pill Badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white shadow-lg backdrop-blur-md sm:mb-6 sm:px-5 sm:py-2">
              <span
                className="h-2 w-2 shrink-0 animate-ping rounded-full bg-[#00B4D8]"
                aria-hidden="true"
              />
              <span className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-[11px] sm:tracking-[0.2em]">
                {siteConfig.address.area}, {siteConfig.address.city} • Open {siteConfig.days} (
                {siteConfig.time})
              </span>
            </div>

            {/* Architectural Headline with Shining Gold Plated Metallic Text */}
            <h1 className="text-3xl font-light leading-[1.12] tracking-tight text-balance drop-shadow-md sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text font-normal text-transparent drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]">
                Care That Feels Like
              </span>{' '}
              <span className="bg-gradient-to-r from-[#BF953F] via-[#FBF5B7] to-[#AA771C] bg-clip-text font-semibold text-transparent underline decoration-[#D4AF37] decoration-wavy underline-offset-8 drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]">
                Home
              </span>
            </h1>

            {/* Refined Subtitle */}
            <p className="mx-auto mt-3.5 max-w-2xl text-sm font-light leading-relaxed tracking-wide text-white/90 text-pretty drop-shadow sm:mt-4 sm:text-lg">
              {siteConfig.name} (formerly Wellcare Medical Center) in {siteConfig.address.area},{' '}
              {siteConfig.address.city} delivers medical, dental, laboratory, orthodontic, and
              Hijama care for your family.
            </p>

            {/* CONCIERGE WIDGET */}
            <div className="mx-auto mt-6 max-w-2xl sm:mt-8">
              <form
                onSubmit={handleQuickSubmit}
                className="flex flex-col gap-3 rounded-3xl border border-white/20 bg-white/95 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:gap-3.5 sm:rounded-[2.5rem] sm:p-5"
              >
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  {/* Name Input */}
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#2B5488]/40 sm:pl-4"
                      aria-hidden="true"
                    >
                      <User className="h-4 w-4 text-[#00B4D8]" />
                    </span>
                    <label htmlFor="heroFullName" className="sr-only">
                      Your Full Name
                    </label>
                    <input
                      id="heroFullName"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="min-h-[48px] w-full rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] pr-4 pl-10 text-base font-medium text-[#2B5488] shadow-sm transition-all placeholder:text-[#2B5488]/45 focus:bg-white focus:ring-2 focus:ring-[#00B4D8]/50 focus:outline-none sm:pl-11 sm:text-sm"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#2B5488]/40 sm:pl-4"
                      aria-hidden="true"
                    >
                      <Phone className="h-4 w-4 text-[#00B4D8]" />
                    </span>
                    <label htmlFor="heroContactNumber" className="sr-only">
                      Contact Number
                    </label>
                    <input
                      id="heroContactNumber"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      placeholder="Contact Number (+971...)"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="min-h-[48px] w-full rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] pr-4 pl-10 text-base font-medium text-[#2B5488] shadow-sm transition-all placeholder:text-[#2B5488]/45 focus:bg-white focus:ring-2 focus:ring-[#00B4D8]/50 focus:outline-none sm:pl-11 sm:text-sm"
                    />
                  </div>
                </div>

                {/* Service Selector & Submit Action */}
                <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
                  <div className="relative flex-1">
                    <label htmlFor="heroServiceSelect" className="sr-only">
                      Select medical service
                    </label>
                    <select
                      id="heroServiceSelect"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="min-h-[48px] w-full cursor-pointer appearance-none rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] pr-10 pl-4 text-base font-medium text-[#2B5488] shadow-sm transition-all focus:bg-white focus:ring-2 focus:ring-[#00B4D8]/50 focus:outline-none sm:text-sm"
                    >
                      <option value="General Consultation">General Consultation</option>
                      <option value="Advanced Dentistry">Advanced Dentistry</option>
                      <option value="Preventive Health Package">Preventive Health Package</option>
                      <option value="Orthodontic Care">Orthodontic Care</option>
                      <option value="Hijama Therapy">Hijama Therapy</option>
                    </select>
                    <span
                      className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-[#2B5488]/40"
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-4 w-4 rotate-90 text-[#00B4D8]" />
                    </span>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="min-h-[48px] w-full shrink-0 rounded-2xl bg-[#2B5488] px-7 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-xl shadow-[#2B5488]/20 transition-all duration-200 hover:bg-[#1E3A60] active:scale-[0.99] disabled:opacity-50 sm:w-auto sm:px-8"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span>{isSubmitting ? 'Connecting...' : 'Secure Booking'}</span>
                      <Send className="h-4 w-4 text-[#00B4D8]" aria-hidden="true" />
                    </span>
                  </Button>
                </div>
              </form>

              {/* Status & Reassurance Note */}
              {feedbackMessage ? (
                <p
                  role="status"
                  className="mt-3 animate-pulse text-xs font-medium tracking-wide text-white"
                >
                  {feedbackMessage}
                </p>
              ) : (
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-white drop-shadow sm:gap-2 sm:text-[11px]">
                  <ShieldCheck
                    className="h-3.5 w-3.5 shrink-0 text-[#00B4D8]"
                    aria-hidden="true"
                  />
                  <span>Instant WhatsApp care coordination</span>
                </p>
              )}
            </div>

            {/* DIRECT CONCIERGE LINE */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium tracking-wide text-white drop-shadow">
              <span>Prefer immediate telephone desk assistance?</span>
              <a
                href={getPhoneHref(siteConfig.phone)}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-bold text-white hover:underline"
              >
                <Phone className="h-3.5 w-3.5 text-[#00B4D8]" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* QUICK TRIAGE NAV (Horizontal swipe on mobile, 5-col grid on sm+) */}
          <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
            <div className="rounded-3xl border border-white/20 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:rounded-[2.5rem] sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-2 px-1 sm:px-2">
                <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#2B5488] sm:text-xs sm:tracking-widest">
                  Quick Triage &amp; Departments
                </h2>
                <Link
                  href="/departments"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-xs font-semibold text-[#2B5488] transition-opacity hover:opacity-85"
                >
                  <span>See All</span>
                  <ChevronRight className="h-3.5 w-3.5 text-[#00B4D8]" aria-hidden="true" />
                </Link>
              </div>

              <div className="mobile-snap-row -mx-1 px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {quickTriageItems.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <Link
                      key={item.slug}
                      href={`/departments/${item.slug}`}
                      className="group flex min-h-[44px] min-w-[116px] shrink-0 snap-start flex-col items-center rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] p-3 text-center shadow-sm transition-all duration-200 hover:bg-[#2B5488] hover:text-white active:scale-[0.98] sm:min-w-0"
                    >
                      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#2B5488]/5 text-[#2B5488] shadow-inner transition-colors group-hover:bg-white/10 group-hover:text-white">
                        <ItemIcon className="h-4 w-4 text-[#00B4D8]" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold leading-tight tracking-tight text-[#2B5488] group-hover:text-white">
                        {item.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR EXPERT DOCTORS SECTION */}
      <section className="lazy-section border-b border-[#2B5488]/10 bg-white py-12 sm:py-20">
        <div className="container-wide">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-12 md:flex-row md:items-end">
            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B4D8] sm:mb-3 sm:text-xs">
                Qualified Medical Professionals
              </span>
              <h2 className="text-2xl font-light tracking-tight text-[#2B5488] sm:text-4xl">
                Meet Our Expert Doctors
              </h2>
            </div>
            <div>
              <Link
                href="/doctors"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2B5488] transition-colors hover:text-[#00B4D8]"
              >
                <span>View All Specialists</span>
                <ChevronRight className="h-4 w-4 text-[#00B4D8]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mobile-snap-row md:grid md:grid-cols-2 md:gap-6">
            {featuredDoctors.map((doc) => (
              <div
                key={doc.name}
                className="group flex min-w-[82vw] max-w-[360px] snap-center flex-col justify-between rounded-3xl border border-[#2B5488]/10 bg-[#F8FAFC] p-5 shadow-sm transition-all duration-300 hover:border-[#00B4D8]/50 hover:shadow-xl sm:p-6 md:min-w-0 md:max-w-none"
              >
                <div>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2B5488]/10 text-[#2B5488] transition-colors group-hover:bg-[#2B5488] group-hover:text-white sm:mb-5 sm:h-16 sm:w-16">
                    <Stethoscope
                      className="h-7 w-7 text-[#00B4D8] group-hover:text-white sm:h-8 sm:w-8"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-1 text-lg font-semibold text-[#2B5488] sm:text-xl">
                    {doc.name}
                  </h3>
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#00B4D8] sm:mb-3">
                    {doc.specialty}
                  </p>
                  <p className="mb-1.5 text-xs text-[#2B5488]/70 sm:mb-2">{doc.qualification}</p>
                  <p className="mb-5 text-xs font-semibold text-[#2B5488]/80 sm:mb-6">
                    {doc.experience}
                  </p>
                </div>
                <Link
                  href="/doctors"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#2B5488]/20 bg-white px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#2B5488] shadow-sm transition-all group-hover:bg-[#2B5488] group-hover:text-white active:scale-[0.99]"
                >
                  Book Consultation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATS & ACCREDITATIONS BAND */}
      <section className="lazy-section border-b border-[#2B5488]/10 bg-[#F8FAFC] py-9 sm:py-12">
        <div className="container-wide">
          <div className="grid grid-cols-2 gap-3 text-center sm:gap-6 md:grid-cols-4">
            {[
              { value: '10+', label: 'Expert Specialists' },
              { value: '10,000+', label: 'Happy Patients' },
              { value: 'Direct', label: 'Insurance Billing' },
              { value: siteConfig.time, label: 'Daily Clinic Hours' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#2B5488]/5 bg-white/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-4"
              >
                <div className="mb-1 text-xl font-bold tabular-nums text-[#2B5488] sm:text-3xl">
                  {stat.value}
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2B5488]/70 sm:text-xs sm:tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLINICAL DEPARTMENTS DIRECTORY */}
      <section className="lazy-section bg-white py-12 sm:py-20">
        <div className="container-wide">
          <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-16">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B4D8] sm:mb-3 sm:text-xs">
              Comprehensive Medical Excellence
            </span>
            <h2 className="text-2xl font-light tracking-tight text-[#2B5488] sm:text-4xl">
              Our Specialized Departments
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#2B5488]/70 sm:mt-3">
              Equipped with diagnostic and clinical care capabilities for families in{' '}
              {siteConfig.address.area}, {siteConfig.address.city}.
            </p>
          </div>

          <div className="mobile-snap-row md:grid md:grid-cols-3 md:gap-6">
            {departmentsList.map((dept) => {
              const DeptIcon = dept.icon;
              return (
                <div
                  key={dept.slug}
                  className="group flex min-w-[82vw] max-w-[350px] snap-center flex-col justify-between rounded-3xl border border-[#2B5488]/10 bg-[#F8FAFC] p-6 shadow-sm transition-all duration-300 hover:border-[#00B4D8]/50 hover:shadow-xl sm:p-8 md:min-w-0 md:max-w-none"
                >
                  <div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2B5488]/5 text-[#2B5488] shadow-inner transition-colors group-hover:bg-[#2B5488] group-hover:text-white sm:mb-6">
                      <DeptIcon
                        className="h-6 w-6 text-[#00B4D8] group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mb-2.5 text-lg font-semibold text-[#2B5488] sm:mb-3 sm:text-xl">
                      {dept.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-[#2B5488]/70 sm:mb-6">
                      {dept.description}
                    </p>
                  </div>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2B5488] transition-colors group-hover:text-[#00B4D8]"
                  >
                    <span>Explore Department</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-center text-[11px] font-medium text-[#2B5488]/60 md:hidden">
            Swipe sideways to explore all departments →
          </p>
        </div>
      </section>

      {/* 5. INSURANCE PARTNERS */}
      <section className="lazy-section border-y border-[#2B5488]/10 bg-[#F8FAFC] py-11 sm:py-16">
        <div className="container-wide">
          <div className="mx-auto mb-7 max-w-xl text-center sm:mb-10">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B4D8] sm:text-xs">
              Seamless Billing
            </span>
            <h3 className="text-2xl font-light text-[#2B5488]">Accepted Insurance Providers</h3>
            <p className="mt-2 text-xs text-[#2B5488]/70 sm:text-sm">
              We support direct billing and pre-approval inquiries across leading regional networks.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
            {insuranceProviders.map((insurer) => (
              <div
                key={insurer}
                className="rounded-xl border border-[#2B5488]/10 bg-white px-4 py-2.5 text-xs font-semibold text-[#2B5488] shadow-sm sm:rounded-2xl sm:px-5 sm:py-3"
              >
                {insurer}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCATION & CONTACT INFO */}
      <section className="lazy-section bg-white py-12 sm:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#00B4D8] sm:mb-3 sm:text-xs">
                Visit Our Facility
              </span>
              <h2 className="mb-4 text-2xl font-light tracking-tight text-[#2B5488] sm:mb-6 sm:text-4xl">
                Conveniently Located in {siteConfig.address.area}
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-[#2B5488]/70 sm:mb-8">
                {siteConfig.name} is located in {siteConfig.address.street}, {siteConfig.address.city}
                , {siteConfig.address.country}. Visit our reception desk or reach out to our care
                team directly.
              </p>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] p-4 shadow-sm sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B5488]/5 text-[#2B5488]">
                    <MapPin className="h-5 w-5 text-[#00B4D8]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#2B5488]">Location Address</h4>
                    <p className="mt-1 text-xs text-[#2B5488]/70">
                      {siteConfig.address.street}, {siteConfig.address.city},{' '}
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] p-4 shadow-sm sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B5488]/5 text-[#2B5488]">
                    <Clock className="h-5 w-5 text-[#00B4D8]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#2B5488]">Working Hours</h4>
                    <p className="mt-1 text-xs text-[#2B5488]/70">
                      {siteConfig.days}: {siteConfig.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#2B5488]/10 bg-[#F8FAFC] p-4 shadow-sm sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B5488]/5 text-[#2B5488]">
                    <Phone className="h-5 w-5 text-[#00B4D8]" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#2B5488]">Direct Contact Lines</h4>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#2B5488]/70">
                      <a
                        href={getPhoneHref(siteConfig.phone)}
                        className="inline-flex min-h-[36px] items-center font-medium hover:text-[#2B5488] hover:underline"
                      >
                        Phone: {siteConfig.phoneDisplay}
                      </a>
                      <span aria-hidden="true">|</span>
                      <a
                        href={getWhatsAppHref(
                          `Hello ${siteConfig.name}, I would like to book an appointment.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center font-medium hover:text-[#2B5488] hover:underline"
                      >
                        WhatsApp: {siteConfig.whatsappDisplay}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-[#2B5488] p-6 text-white shadow-2xl sm:rounded-[2.5rem] sm:p-8">
              <div
                className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-[#00B4D8]/20 blur-3xl sm:h-80 sm:w-80"
                aria-hidden="true"
              />
              <h3 className="relative z-10 mb-3 text-xl font-semibold sm:mb-4 sm:text-2xl">
                Request a Callback
              </h3>
              <p className="relative z-10 mb-5 text-sm leading-relaxed text-white/80 sm:mb-6">
                Leave your contact details and our care coordinator will assist you promptly during
                clinic hours ({siteConfig.days}, {siteConfig.time}).
              </p>

              <form onSubmit={handleQuickSubmit} className="relative z-10 space-y-3.5 sm:space-y-4">
                <div>
                  <label
                    htmlFor="callbackName"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80 sm:mb-2"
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
                    className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 focus:ring-2 focus:ring-[#00B4D8] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="callbackPhone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80 sm:mb-2"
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
                    className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 focus:ring-2 focus:ring-[#00B4D8] focus:outline-none sm:text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] w-full rounded-xl bg-[#00B4D8] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-[#00B4D8]/90 active:scale-[0.99]"
                >
                  {isSubmitting ? 'Submitting...' : 'Request Callback'}
                </Button>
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