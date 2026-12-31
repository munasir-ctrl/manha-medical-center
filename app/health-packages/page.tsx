'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Clock,
  Phone,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { healthPackages } from '@/lib/content';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HealthPackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedInsurance, setSelectedInsurance] = useState<string>('');
  const [checkedInsurance, setCheckedInsurance] = useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(healthPackages.map((pkg) => pkg.category)))];

  const filteredPackages =
    selectedCategory === 'All'
      ? healthPackages
      : healthPackages.filter((pkg) => pkg.category === selectedCategory);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Health Packages', url: '/health-packages' },
  ];

  const servicesListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Health & Wellness Packages — ${siteConfig.name}`,
    description: `Medical checkup packages, lab profiles, dental care, orthodontics, and Hijama therapy in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/health-packages'),
    numberOfItems: healthPackages.length,
    itemListElement: healthPackages.map((pkg, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: pkg.name,
        description: pkg.description,
        url: `${absoluteUrl('/health-packages')}#${pkg.slug}`,
        provider: {
          '@id': `${absoluteUrl('/')}#clinic`,
        },
      },
    })),
  };

  const handleCheckEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInsurance) return;
    setCheckedInsurance(selectedInsurance);
  };

  const phoneHref = getPhoneHref(siteConfig.phone);
  const generalWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to inquire about your health packages.`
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
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  Services &amp; Packages • {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="max-w-3xl"
              >
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Preventive Panels &amp; <span className="text-gradient">Clinical Care</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  Curated wellness laboratory panels, Hijama therapy, women&apos;s health screenings,
                  and dental services at {siteConfig.name} in {siteConfig.address.area},{' '}
                  {siteConfig.address.city}.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-10 sm:py-16">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter health packages by category"
            className="mobile-snap-row mb-8 justify-start gap-2 sm:mb-12 sm:flex-wrap sm:justify-center sm:overflow-visible"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'min-h-[42px] shrink-0 snap-start rounded-full px-4 text-xs font-bold transition-all duration-200 active:scale-[0.98] sm:min-h-[44px] sm:px-5 sm:text-sm',
                    active
                      ? 'bg-brand-gradient border border-[#f3d98b]/60 text-white shadow-sm'
                      : 'royal-gold-pill bg-white text-[#385b80] hover:text-[#04244d]'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Packages Grid */}
          <div className="mb-14 grid items-stretch gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-16 lg:grid-cols-3">
            {filteredPackages.map((pkg, idx) => {
              const whatsappUrl = getWhatsAppHref(
                `Hello ${siteConfig.name}, I would like to inquire about "${pkg.name}". Please share availability and next steps.`
              );

              return (
                <motion.article
                  key={pkg.slug}
                  id={pkg.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.05, ease: EASE }}
                  className={cn(
                    'card-hover relative flex flex-col rounded-2xl p-5 sm:rounded-3xl sm:p-7',
                    pkg.popular ? 'royal-gold-frame' : 'royal-gold-pill bg-white'
                  )}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-3 py-0.5 text-[10px] font-extrabold tracking-wide text-[#04244d] uppercase shadow-xs sm:text-[11px]">
                      Most Requested
                    </span>
                  )}

                  <div className="flex flex-1 flex-col">
                    <span className="text-[10px] font-extrabold tracking-wider text-[#0a68c7] uppercase sm:text-[11px]">
                      {pkg.category}
                    </span>
                    <h2 className="font-display mt-2 text-lg font-extrabold text-[#04244d] sm:text-xl">
                      {pkg.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {pkg.description}
                    </p>

                    <div className="my-4 border-t border-[#e7d8a6]/75 sm:my-5" />

                    <ul className="mb-6 flex-grow space-y-2.5 sm:mb-7">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-xs text-[#385b80] sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-gradient mt-auto flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 px-5 text-sm font-bold text-white transition hover:brightness-110 active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                    <span>Inquire &amp; Book</span>
                  </a>
                </motion.article>
              );
            })}
          </div>

          {/* Insurance Eligibility Checker */}
          <div className="royal-gold-frame mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e7d8a6]/80 bg-white text-[#b88f1d] shadow-xs">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#04244d] sm:text-3xl">
              Insurance Eligibility Check
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#385b80] sm:text-base">
              Select your insurance provider to confirm direct coverage support before scheduling
              your visit.
            </p>
            <form
              onSubmit={handleCheckEligibility}
              className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="packageInsuranceSelect" className="sr-only">
                Select your insurance provider
              </label>
              <select
                id="packageInsuranceSelect"
                value={selectedInsurance}
                onChange={(e) => {
                  setSelectedInsurance(e.target.value);
                  setCheckedInsurance(null);
                }}
                className="min-h-[48px] flex-1 rounded-xl border border-[#e7d8a6] bg-white px-4 text-base font-semibold text-[#04244d] focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/25 focus:outline-none sm:text-sm"
              >
                <option value="">Select your insurance</option>
                {siteConfig.insurance.map((ins) => (
                  <option key={ins} value={ins}>
                    {ins}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="min-h-[48px] shrink-0 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-sm transition hover:brightness-105 active:scale-[0.99]"
              >
                Check
              </button>
            </form>

            {checkedInsurance && (
              <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-xl border border-[#0e8a5f]/25 bg-[#e9f8f0] px-4 py-3 text-xs font-semibold text-[#0e8a5f] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {checkedInsurance} is accepted at {siteConfig.name}. Message reception to confirm
                  policy pre-approval.
                </span>
              </div>
            )}
          </div>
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
                Need help choosing a screening panel?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Our medical reception team can guide you on preparation, fasting, and appointment
                times.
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
                href={generalWhatsApp}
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
              <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesListSchema) }}
        />
      </div>
    </SmoothScroll>
  );
}