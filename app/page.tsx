'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  Check,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  SmilePlus,
  Activity,
  TestTube2,
  HeartPulse,
  Award,
  UserCheck,
  ChevronDown,
  ChevronUp,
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

export default function HomePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(SERVICES[0].title);
  const [sentNote, setSentNote] = useState('');
  const [showAllHeroDoctors, setShowAllHeroDoctors] = useState(false);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

  const heroDoctors = showAllHeroDoctors ? doctors : doctors.slice(0, 6);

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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F2342] antialiased">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B192E] via-[#0F2342] to-[#173561] text-white">
        <div
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[#0284C7]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/4 h-[280px] w-[280px] rounded-full bg-[#D4AF6A]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 py-12 sm:py-16 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/35 bg-[#D4AF6A]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F3DFA2]">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                <span>
                  {siteConfig.address.area}, {siteConfig.address.city} • {siteConfig.days}
                </span>
              </div>

              <h1 className="font-display mt-5 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Refined medical &amp; dental care,{' '}
                <span className="text-[#7DD3FC]">built around calm.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
                At <strong className="font-semibold text-white">{siteConfig.name}</strong>{' '}
                (formerly Wellcare Medical Center) in {siteConfig.address.area},{' '}
                {siteConfig.address.city}, experienced clinicians unite dentistry, orthodontics,
                diagnostic lab services, and Hijama therapy in a serene, modern setting.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/book"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0284C7]/25 transition-all hover:bg-[#0369A1]"
                >
                  <span>Schedule Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={phoneHref}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                </a>

                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-xs text-slate-200/85 sm:grid-cols-3 sm:text-sm">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Appointments &amp; walk-ins</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Leading UAE insurance plans</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Open daily {siteConfig.time}</span>
                </div>
              </div>

              {/* Welcoming Doctors Strip */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.07] p-3.5 backdrop-blur-md sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#F3DFA2] uppercase">
                    <UserCheck className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>Welcoming You ({doctors.length} Specialists)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowAllHeroDoctors((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 transition-colors hover:text-white"
                    >
                      <span>{showAllHeroDoctors ? 'Show less' : `Show all ${doctors.length}`}</span>
                      {showAllHeroDoctors ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#7DD3FC] hover:underline"
                    >
                      <span>Directory</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {heroDoctors.map((doc) => {
                    const displayName = `Dr. ${doc.name}`;
                    const initials = doc.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2);

                    return (
                      <Link
                        key={doc.slug}
                        href={`/doctors/${doc.slug}`}
                        className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B192E]/65 px-3 py-2 transition-all hover:border-[#7DD3FC]/50 hover:bg-[#0B192E]"
                      >
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#D4AF6A]/40 bg-[#D4AF6A]/15">
                          {doc.image ? (
                            <Image
                              src={doc.image}
                              alt={displayName}
                              fill
                              sizes="36px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center text-xs font-bold text-[#F3DFA2]">
                              {initials}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-white group-hover:text-[#7DD3FC]">
                            {displayName}
                          </p>
                          <p className="truncate text-[11px] text-slate-300/85">{doc.title}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Effortless Booking Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white p-6 text-[#0F2342] shadow-2xl sm:p-8">
                <div className="flex items-start justify-between gap-3 border-b border-[#0F2342]/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-widest text-[#0284C7] uppercase">
                      Instant Request
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-bold text-[#0F2342]">
                      Reserve Your Visit
                    </h2>
                  </div>
                  <ShieldCheck className="h-6 w-6 shrink-0 text-[#0284C7]" aria-hidden="true" />
                </div>

                <form onSubmit={handleQuickBooking} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="homeDeptSelect"
                      className="block text-xs font-semibold tracking-wider text-[#475569] uppercase"
                    >
                      Department
                    </label>
                    <select
                      id="homeDeptSelect"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-4 text-base font-medium text-[#0F2342] focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-[#0284C7]/20 focus:outline-none sm:text-sm"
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
                      className="block text-xs font-semibold tracking-wider text-[#475569] uppercase"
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
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-4 text-base font-medium text-[#0F2342] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-[#0284C7]/20 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="homeNameInput"
                      className="block text-xs font-semibold tracking-wider text-[#475569] uppercase"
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
                      className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-4 text-base font-medium text-[#0F2342] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-[#0284C7]/20 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2342] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1B3866] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </button>
                </form>

                {sentNote ? (
                  <p role="status" className="mt-3 text-center text-xs font-semibold text-[#0284C7]">
                    {sentNote}
                  </p>
                ) : (
                  <p className="mt-3 text-center text-xs text-[#64748B]">
                    Commercial Muwailah, Sharjah • Near Med7 Pharmacy
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLINICAL DEPARTMENTS */}
      <section className="py-14 sm:py-20">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#0284C7] uppercase">
                Departments
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0F2342] sm:text-4xl">
                Specialized care, thoughtfully delivered
              </h2>
            </div>
            <Link
              href="/departments"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F2342] hover:text-[#0284C7]"
            >
              <span>All departments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.slug}
                  href={`/departments/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#0F2342]/10 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7] transition-colors group-hover:bg-[#0F2342] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-[#0F2342]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.subtitle}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
                    <span>Explore specialty</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOCTORS & INSURANCE */}
      <section className="border-t border-[#0F2342]/10 bg-white py-14 sm:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Doctors Column */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest text-[#0284C7] uppercase">
                Clinical Team
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0F2342] sm:text-3xl">
                Experienced specialists you can trust
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {doctors.slice(0, 4).map((doc) => (
                  <div
                    key={doc.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#0F2342]/10 bg-[#F8FAFC] p-5"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F2342]">
                        Dr. {doc.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#0284C7]">{doc.title}</p>
                      <p className="mt-2 text-xs text-[#475569]">
                        {doc.experience}+ Years Clinical Experience • {doc.specialty}
                      </p>
                    </div>
                    <div className="mt-5 flex gap-2">
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="flex min-h-[40px] flex-1 items-center justify-center rounded-lg border border-[#0F2342]/15 bg-white px-3 text-xs font-semibold text-[#0F2342] hover:bg-[#F1F5F9]"
                      >
                        Profile
                      </Link>
                      <Link
                        href={`/book?doctor=${doc.slug}`}
                        className="flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#0F2342] px-3 text-xs font-semibold text-white hover:bg-[#1B3866]"
                      >
                        Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insurance & Location Column */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#0F2342]/10 bg-[#F8FAFC] p-6 sm:p-7">
                <p className="text-xs font-bold tracking-widest text-[#0284C7] uppercase">
                  Insurance &amp; Location
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-[#0F2342]">
                  Direct Coverage &amp; Easy Access
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {INSURERS.map((insurer) => (
                    <span
                      key={insurer}
                      className="rounded-lg border border-[#0F2342]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2342]"
                    >
                      {insurer}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-[#0F2342]/10 pt-5 text-xs text-[#475569] sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                    <span>
                      {siteConfig.address.street}, {siteConfig.address.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {siteConfig.days}: {siteConfig.time}
                    </span>
                  </div>
                </div>

                <Link
                  href="/insurance"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline sm:text-sm"
                >
                  <span>Check insurance &amp; coverage details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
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