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
    `Hello ${siteConfig.name}, I would like to learn more about your clinic and services.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Header */}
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
                    <Link href={c.url} className="hover:text-[#008ca0]">
                      {c.name}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                Our Story &amp; Standards
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                About {siteConfig.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-12 sm:py-16">
          {/* Hero Clinic Frame */}
          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#dde9ef] bg-[#eef7fa] shadow-xs">
            <img
              src="/manha-hero.jpg"
              alt={`${siteConfig.name} interior in ${siteConfig.address.area}, ${siteConfig.address.city}`}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Story & Stats */}
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-[#4f667d] lg:col-span-7">
              <p>
                At <strong className="font-semibold text-[#0f366e]">{siteConfig.name}</strong>{' '}
                (formerly Wellcare Medical Center), compassionate care and clinical expertise come
                together to serve families across {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
              </p>
              <p>
                Our multidisciplinary team brings together general practitioners, dentists,
                orthodontists, Hijama therapists, and diagnostic laboratory professionals to deliver
                coordinated care tailored to each patient.
              </p>
              <p>
                Designed for comfort and safety, our clinic combines modern diagnostic technology
                with clear communication, hygienic treatment suites, and straightforward direct
                insurance billing.
              </p>

              <div className="flex items-start gap-3 rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-5 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0f366e]">Clinic Location</p>
                  <p className="mt-0.5 text-[#4f667d]">
                    {siteConfig.address.street}, {siteConfig.address.city},{' '}
                    {siteConfig.address.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-5 text-center"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#008ca0] shadow-xs">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums text-[#0f366e] sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#5d738a]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values */}
          <section className="mt-16 border-t border-[#dde9ef] pt-14">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                How We Care
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#0f366e] sm:text-3xl">
                Our Core Values
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {coreValues.map((value) => (
                <div
                  key={value.title}
                  className="card-hover flex items-start gap-4 rounded-2xl border border-[#dde9ef] bg-white p-6"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0f366e]">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4f667d]">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Ready to schedule your visit?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Open {siteConfig.days}, {siteConfig.time} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2cc4d3] px-5 text-sm font-semibold text-[#07162b] transition hover:bg-[#5cdce8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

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