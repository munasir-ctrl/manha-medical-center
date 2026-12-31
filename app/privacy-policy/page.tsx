import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  Clock,
  Cookie,
  FileCheck2,
  HeartPulse,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${siteConfig.name} collects, uses, protects, and discloses personal and health information in compliance with UAE Federal Law No. 45 of 2021.`,
  alternates: { canonical: absoluteUrl('/privacy-policy') },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: `Data protection, patient rights, and security practices at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/privacy-policy'),
    type: 'website',
  },
};

const COLLECTED_INFO = [
  {
    label: 'Personal Identification Information',
    detail: 'Name, date of birth, gender, contact details, and emergency contact information.',
  },
  {
    label: 'Health Information',
    detail: 'Medical history, current health conditions, treatments, prescriptions, and test results.',
  },
  {
    label: 'Financial Information',
    detail: 'Insurance details, billing information, and payment history.',
  },
  {
    label: 'Demographic Information',
    detail: 'Age, ethnicity, and other relevant clinical data.',
  },
];

const USAGE_ITEMS = [
  'To provide medical services and treatment.',
  'To communicate with you regarding appointments, test results, and follow-up care.',
  'To process billing and insurance claims.',
  'To comply with legal and regulatory requirements.',
  'To improve our services and enhance patient experience.',
];

const DISCLOSURE_ITEMS = [
  {
    label: 'Healthcare Providers',
    detail: 'Other medical professionals involved in your care.',
  },
  {
    label: 'Insurance Companies',
    detail: 'To process claims and verify coverage.',
  },
  {
    label: 'Regulatory Authorities',
    detail: 'As required by law for compliance and reporting purposes.',
  },
  {
    label: 'Third-Party Service Providers',
    detail:
      'Who assist us in operating our services (e.g., billing, IT support) under strict confidentiality agreements.',
  },
];

const RIGHTS_ITEMS = [
  'Access your personal information and request corrections.',
  'Withdraw consent for the use of your personal information where applicable.',
  'Request deletion of your personal information, subject to legal and regulatory obligations.',
];

export default function PrivacyPolicyPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Privacy Policy', url: '/privacy-policy' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I have a question regarding your Privacy Policy.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 max-w-5xl py-8 sm:py-14">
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
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  UAE PDPL Compliance
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Privacy <span className="text-gradient">Policy</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  <strong className="font-bold text-[#04244d]">{siteConfig.name}</strong> is
                  committed to protecting the privacy and security of your personal information in
                  compliance with applicable laws, including UAE Federal Law No. 45 of 2021 on the
                  Protection of Personal Data.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Policy Sections */}
        <main className="container-wide max-w-5xl space-y-6 py-10 sm:space-y-8 sm:py-14">
          {/* 1. Information We Collect */}
          <section className="royal-gold-frame rounded-3xl p-5 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-white text-[#0a68c7]">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                1. Information We Collect
              </h2>
            </div>
            <p className="mb-4 text-sm text-[#385b80]">
              We may collect the following types of personal information:
            </p>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {COLLECTED_INFO.map((item) => (
                <div
                  key={item.label}
                  className="royal-gold-pill rounded-2xl bg-white p-4 sm:p-5"
                >
                  <h3 className="text-sm font-extrabold text-[#04244d]">{item.label}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. How We Use Your Information */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <HeartPulse className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                2. How We Use Your Information
              </h2>
            </div>
            <ul className="space-y-2.5">
              {USAGE_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#e7d8a6]/75 bg-[#f6fbff] px-4 py-3 text-xs font-medium text-[#385b80] sm:text-sm"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Disclosure of Your Information */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <Share2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                3. Disclosure of Your Information
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {DISCLOSURE_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#e7d8a6]/75 bg-[#f6fbff] p-4"
                >
                  <h3 className="text-sm font-extrabold text-[#04244d]">{item.label}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#385b80]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Data Security */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                4. Data Security
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
              We implement appropriate technical and organizational measures to protect your personal
              information against unauthorized access, alteration, disclosure, or destruction. Our
              staff is trained on data protection practices, and we regularly review our security
              measures.
            </p>
          </section>

          {/* 5. Your Rights */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                5. Your Rights
              </h2>
            </div>
            <p className="mb-3 text-sm text-[#385b80]">You have the right to:</p>
            <ul className="space-y-2.5">
              {RIGHTS_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#e7d8a6]/75 bg-[#f6fbff] px-4 py-3 text-xs font-medium text-[#385b80] sm:text-sm"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0e8a5f]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6 & 7 side-by-side on desktop */}
          <div className="grid gap-6 sm:grid-cols-2">
            <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-7">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                  <Cookie className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#04244d] sm:text-xl">
                  6. Cookies &amp; Tracking
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[#385b80] sm:text-sm">
                Our website may use cookies and similar technologies to enhance user experience. You
                can manage preferences in your browser or review our{' '}
                <Link href="/cookie-policy" className="font-bold text-[#0a68c7] hover:underline">
                  Cookie Policy
                </Link>
                .
              </p>
            </section>

            <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-7">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                  <RefreshCw className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#04244d] sm:text-xl">
                  7. Policy Updates
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[#385b80] sm:text-sm">
                We may update this Privacy Policy from time to time. Any changes will be posted on
                this page with an updated effective date. Continued use of our services constitutes
                acceptance of the revised policy.
              </p>
            </section>
          </div>

          {/* 8. Contact Us Card */}
          <section className="royal-gold-dark rounded-3xl p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">8. Contact Us</h2>
            <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
              <strong className="font-bold text-[#f5e29c]">{siteConfig.name}</strong> —{' '}
              {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-5 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </section>
        </main>

        {/* Mobile sticky bar */}
        <div className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#e7d8a6]/80 bg-white/95 px-4 pt-2.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="royal-gold-pill flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-bold text-[#04244d]"
            >
              <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
              <span>WhatsApp</span>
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