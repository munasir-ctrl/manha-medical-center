'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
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

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="max-w-3xl"
            >
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                Services &amp; Packages • {siteConfig.address.city}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                Preventive Panels &amp; Clinical Care
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                Curated wellness laboratory panels, Hijama therapy, women&apos;s health screenings,
                and dental services at {siteConfig.name} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-12 sm:py-16">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter health packages by category"
            className="mobile-snap-row mb-10 justify-start gap-2 sm:mb-12 sm:flex-wrap sm:justify-center sm:overflow-visible"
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
                    'min-h-[44px] shrink-0 snap-start rounded-full px-5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]',
                    active
                      ? 'bg-[#0f366e] text-white shadow-sm'
                      : 'border border-[#dde9ef] bg-[#f7fafc] text-[#4f667d] hover:border-[#2cc4d3] hover:text-[#0f366e]'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Packages Grid */}
          <div className="mb-16 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                    'card-hover relative flex flex-col rounded-2xl border bg-white p-6 sm:p-7',
                    pkg.popular
                      ? 'border-[#2cc4d3] ring-1 ring-[#2cc4d3]/30'
                      : 'border-[#dde9ef]'
                  )}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-6 rounded-full bg-[#0f366e] px-3 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase">
                      Most Requested
                    </span>
                  )}

                  <div className="flex flex-1 flex-col">
                    <span className="text-[11px] font-bold tracking-wider text-[#008ca0] uppercase">
                      {pkg.category}
                    </span>
                    <h2 className="font-display mt-2 text-xl font-bold text-[#0f366e]">
                      {pkg.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4f667d]">
                      {pkg.description}
                    </p>

                    <div className="my-5 border-t border-[#eef4f8]" />

                    <ul className="mb-7 flex-grow space-y-2.5">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm text-[#4f667d]">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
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
                    className="mt-auto flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-5 text-sm font-semibold text-white transition hover:bg-[#17488e] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Inquire &amp; Book</span>
                  </a>
                </motion.article>
              );
            })}
          </div>

          {/* Insurance Eligibility Checker */}
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#dde9ef] bg-[#f7fafc] p-6 text-center sm:p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef9fb] text-[#008ca0]">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0f366e] sm:text-3xl">
              Insurance Eligibility Check
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4f667d] sm:text-base">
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
                className="min-h-[48px] flex-1 rounded-xl border border-[#dde9ef] bg-white px-4 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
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
                className="min-h-[48px] shrink-0 rounded-xl bg-[#0f366e] px-6 text-sm font-semibold text-white transition hover:bg-[#17488e] active:scale-[0.99]"
              >
                Check
              </button>
            </form>

            {checkedInsurance && (
              <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-xl border border-[#0e8a5f]/25 bg-[#e9f8f0] px-4 py-3 text-xs font-medium text-[#0e8a5f] sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {checkedInsurance} is accepted at {siteConfig.name}. Message reception to confirm
                  policy pre-approval.
                </span>
              </div>
            )}
          </div>
        </main>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Need help choosing a screening panel?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Our medical reception team can guide you on preparation, fasting, and appointment
                times.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2cc4d3] px-5 text-sm font-semibold text-[#07162b] transition hover:bg-[#5cdce8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#2cc4d3]" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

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