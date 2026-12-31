import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  HeartPulse,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About Manha by Well Care Medical Center LLC',
  description:
    'Learn about Manha by Well Care Medical Center LLC — a multidisciplinary medical and dental clinic in Commercial Muwailah, Sharjah, UAE, serving families with compassionate, patient-centered care.',
  alternates: { canonical: absoluteUrl('/about') },
  openGraph: {
    title: 'About | Manha by Well Care Medical Center LLC',
    description:
      'Multidisciplinary medical, dental, orthodontic, laboratory, and Hijama care in Commercial Muwailah, Sharjah.',
    url: absoluteUrl('/about'),
    type: 'website',
  },
};

const stats = [
  { icon: Users, value: '10+', label: 'Specialist Doctors' },
  { icon: Award, value: '3+', label: 'Years of Care' },
  { icon: HeartPulse, value: '10k+', label: 'Patients Served' },
  { icon: ShieldCheck, value: '10+', label: 'Insurance Networks' },
];

const coreValues = [
  {
    title: 'Compassion First',
    desc: 'Every patient is treated with dignity, empathy, and genuine care — never as a number.',
  },
  {
    title: 'Clinical Excellence',
    desc: 'Our doctors hold recognized qualifications and follow evidence-based protocols across every department.',
  },
  {
    title: 'Accessible Care',
    desc: 'We accept major UAE insurance networks, keep processes transparent, and maintain convenient daily hours.',
  },
  {
    title: 'Family-Centered',
    desc: 'From children to seniors, we coordinate care for your whole family under one roof with continuity and trust.',
  },
];

export default function AboutPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment and learn more about your clinic.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2.25rem] sm:p-9">
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
                aria-hidden="true"
              />

              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#385b80]"
              >
                {breadcrumbItems.map((c, idx) => (
                  <span key={c.url} className="inline-flex items-center gap-2">
                    {idx > 0 && <span>/</span>}
                    {idx === breadcrumbItems.length - 1 ? (
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/75 pb-3.5">
                <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.address.area}, {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  About <span className="text-gradient">{siteConfig.name}</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-10 sm:py-16">
          {/* Hero Clinic Frame */}
          <div className="royal-gold-dark relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-[1.75rem] p-2 sm:mb-12 sm:rounded-3xl">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#f5e29c]/35">
              <img
                src="/manha-hero.jpg"
                alt={`${siteConfig.name} interior in ${siteConfig.address.area}, ${siteConfig.address.city}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Story & Stats */}
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 text-sm leading-relaxed text-[#385b80] sm:space-y-5 sm:text-base lg:col-span-7">
              <p>
                At <strong className="font-extrabold text-[#04244d]">{siteConfig.name}</strong>{' '}
                (formerly Wellcare Medical Center), compassionate care and clinical expertise come
                together to serve families across {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
              </p>
              <p>
                Our multidisciplinary team brings together general practitioners, dentists,
                orthodontists, pedodontists, Hijama therapists, and diagnostic laboratory
                professionals to deliver coordinated care tailored to each patient.
              </p>
              <p>
                Designed for comfort and safety, our clinic combines modern diagnostic technology
                with clear communication, hygienic treatment rooms, and straightforward direct
                insurance billing.
              </p>

              <div className="royal-gold-pill flex items-start gap-3 rounded-2xl bg-white p-5 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                <div>
                  <p className="font-extrabold text-[#04244d]">Clinic Location</p>
                  <p className="mt-0.5 text-[#385b80]">
                    {siteConfig.address.street}, {siteConfig.address.city},{' '}
                    {siteConfig.address.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="royal-gold-pill rounded-2xl bg-white p-4 text-center sm:p-5"
                >
                  <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="font-display text-gradient text-2xl font-extrabold tabular-nums sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#385b80]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <section className="mt-14 border-t border-[#e7d8a6]/75 pt-12 sm:mt-16 sm:pt-14">
            <div className="mb-7 max-w-2xl sm:mb-8">
              <p className="text-xs font-extrabold tracking-widest text-[#0a68c7] uppercase">
                How We Care
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#04244d] sm:text-3xl">
                Our Core Values
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {coreValues.map((value) => (
                <div
                  key={value.title}
                  className="royal-gold-pill card-hover flex items-start gap-4 rounded-2xl bg-white p-5 sm:p-6"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#04244d] sm:text-lg">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {value.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/50 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Ready to schedule your visit?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Open {siteConfig.days}, {siteConfig.time} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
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
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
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
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}