'use client';

import { useState } from 'react';
import { Check, Calendar, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { healthPackages } from '@/lib/content';
import { getWhatsAppHref, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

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

  const offersListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Health & Wellness Packages — ${siteConfig.name}`,
    description: `Medical checkup packages, lab profiles, dental care, and Hijama therapy in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/health-packages'),
    numberOfItems: healthPackages.length,
    itemListElement: healthPackages.map((pkg, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Offer',
        name: pkg.name,
        description: pkg.description,
        price: String(pkg.price),
        priceCurrency: 'AED',
        availability: 'https://schema.org/InStock',
        url: `${absoluteUrl('/health-packages')}#${pkg.slug}`,
        offeredBy: {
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

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10">
          {/* Header */}
          <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
            <span className="bg-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Services &amp; Packages •
              Sharjah
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              Specialized care for <span className="text-gradient">every need</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-xl">
              Transparent AED pricing at {siteConfig.name} in {siteConfig.address.area},{' '}
              {siteConfig.address.city} for lab wellness profiles, Hijama therapy, women&apos;s
              health checkups, and dental care.
            </p>
          </div>

          {/* Category Filter Pills (Swipeable on mobile, wrapped on tablet/desktop) */}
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
                    'min-h-[44px] shrink-0 snap-start rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.98]',
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                      : 'border-border/80 bg-background/85 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Packages Grid */}
          <div className="mb-14 grid items-stretch gap-6 sm:mb-20 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((pkg) => {
              const whatsappUrl = getWhatsAppHref(
                `Hello ${siteConfig.name}, I would like to book an appointment for the "${pkg.name}" package (AED ${pkg.price}). Please guide me through the next steps.`
              );

              return (
                <article
                  key={pkg.slug}
                  id={pkg.slug}
                  className={cn(
                    'card-hover glass relative flex flex-col rounded-2xl border p-5 transition-all duration-300 sm:rounded-3xl sm:p-8',
                    pkg.popular
                      ? 'border-primary bg-background/90 pt-8 shadow-xl shadow-primary/10 ring-2 ring-primary/20 sm:pt-9 sm:shadow-2xl'
                      : 'border-border/80 shadow-sm'
                  )}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-primary px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-lg shadow-primary/30">
                      <Sparkles className="h-3 w-3" aria-hidden="true" /> Most Popular
                    </div>
                  )}

                  <div className="flex flex-1 flex-col">
                    <span className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary sm:mb-2">
                      {pkg.category}
                    </span>
                    <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      {pkg.name}
                    </h2>
                    <p className="mt-1.5 mb-5 text-sm leading-relaxed text-muted-foreground sm:mb-6">
                      {pkg.description}
                    </p>

                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-border/60 pt-4 sm:mb-6 sm:justify-start sm:gap-2.5">
                      <span className="text-[11px] font-medium uppercase text-muted-foreground sm:text-xs">
                        Starting From
                      </span>
                      <span className="font-display text-2xl font-extrabold tabular-nums text-primary sm:text-3xl">
                        AED {pkg.price}
                      </span>
                    </div>

                    <ul className="mb-6 flex-grow space-y-2.5 sm:mb-8 sm:space-y-3">
                      {pkg.features.map((f) => {
                        const colonIndex = f.indexOf(':');
                        const hasBoldPrefix = colonIndex > 0 && colonIndex < 25;

                        return (
                          <li key={f} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-success"
                              aria-hidden="true"
                            />
                            <span
                              className={
                                hasBoldPrefix
                                  ? 'font-bold text-foreground'
                                  : 'leading-relaxed text-muted-foreground'
                              }
                            >
                              {f}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-primary/30 active:scale-[0.99]"
                  >
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Book Now</span>
                  </a>
                </article>
              );
            })}
          </div>

          {/* Insurance Eligibility Checker */}
          <div className="glass mx-auto max-w-2xl rounded-2xl border border-border/80 p-5 text-center shadow-xl sm:rounded-3xl sm:p-10 sm:shadow-2xl">
            <div className="bg-primary-soft mb-3 inline-flex rounded-2xl p-3 text-primary sm:mb-4">
              <ShieldCheck className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold text-foreground sm:text-3xl">
              Insurance eligibility checker
            </h2>
            <p className="mx-auto mt-2 text-xs leading-relaxed text-muted-foreground text-pretty sm:text-base">
              Select your insurance provider to check coverage support before booking your screening
              package.
            </p>
            <form
              onSubmit={handleCheckEligibility}
              className="mx-auto mt-5 flex max-w-md flex-col gap-3 sm:mt-6 sm:flex-row"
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
                className="focus-ring min-h-[48px] flex-1 rounded-xl border border-input bg-background/90 px-4 py-3 text-base text-foreground outline-none transition-all sm:text-sm"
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
                className="min-h-[48px] shrink-0 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-primary/30 active:scale-[0.99]"
              >
                Check
              </button>
            </form>

            {checkedInsurance && (
              <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {checkedInsurance} is supported at {siteConfig.name}. Tap Book Now or call reception
                  to confirm policy pre-approval.
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(offersListSchema) }}
      />
    </div>
  );
}