import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  ShieldCheck,
  FileText,
  Phone,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Insurance Partners & Direct Billing Coverage',
  description:
    'Check insurance coverage, direct billing, and pre-authorization requirements at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah.',
  alternates: { canonical: absoluteUrl('/insurance') },
  openGraph: {
    title: 'Insurance Partners & Coverage | Manha by Well Care Medical Center LLC',
    description:
      'Direct insurance billing, TPA support, and claim checklist at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah.',
    url: absoluteUrl('/insurance'),
    type: 'website',
  },
};

export default function InsurancePage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Insurance', url: '/insurance' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to verify my insurance coverage.`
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
                  Direct Billing &amp; Pre-Approvals
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Insurance Partners &amp; <span className="text-gradient">Coverage</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  At {siteConfig.name} in {siteConfig.address.area}, {siteConfig.address.city}, we
                  work with leading UAE insurance providers and TPAs to simplify direct billing and
                  pre-authorizations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-10 sm:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column */}
            <div className="space-y-8 lg:col-span-7 sm:space-y-10">
              {/* Accepted Networks */}
              <section
                aria-labelledby="accepted-networks-heading"
                className="royal-gold-frame rounded-3xl p-5 sm:p-8"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                  <h2
                    id="accepted-networks-heading"
                    className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl"
                  >
                    Accepted Insurance Networks
                  </h2>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#385b80] sm:text-base">
                  Coverage depends on your specific policy tier and network rules. Our reception
                  team is happy to verify eligibility before your visit.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {siteConfig.insurance.map((insurer) => (
                    <span
                      key={insurer}
                      className="royal-gold-pill rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#04244d] sm:text-sm"
                    >
                      {insurer}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3">
                  <li className="royal-gold-pill flex items-start gap-3 rounded-2xl bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0e8a5f]"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm">
                      <strong className="font-extrabold text-[#04244d]">
                        Third-Party Administrators (TPAs):
                      </strong>{' '}
                      <span className="text-[#385b80]">
                        Support for major regional and international TPAs subject to plan network
                        rules.
                      </span>
                    </div>
                  </li>
                  <li className="royal-gold-pill flex items-start gap-3 rounded-2xl bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0e8a5f]"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm">
                      <strong className="font-extrabold text-[#04244d]">Corporate Plans:</strong>{' '}
                      <span className="text-[#385b80]">
                        Coverage assistance for eligible employer and family health policies.
                      </span>
                    </div>
                  </li>
                  <li className="royal-gold-pill flex items-start gap-3 rounded-2xl bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0e8a5f]"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm">
                      <strong className="font-extrabold text-[#04244d]">Direct Billing:</strong>{' '}
                      <span className="text-[#385b80]">
                        Available for eligible policies subject to prior approval from your insurer.
                      </span>
                    </div>
                  </li>
                </ul>
              </section>

              {/* What to Bring */}
              <section
                aria-labelledby="what-to-bring-heading"
                className="royal-gold-pill rounded-3xl bg-white p-5 sm:p-8"
              >
                <h2
                  id="what-to-bring-heading"
                  className="font-display flex items-center gap-2 text-xl font-extrabold text-[#04244d] sm:text-2xl"
                >
                  <FileText className="h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                  <span>What to Bring for Insurance Claims</span>
                </h2>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-3 rounded-2xl border border-[#e7d8a6]/75 bg-[#f6fbff] p-4 text-xs text-[#385b80] sm:text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                      aria-hidden="true"
                    />
                    <span>
                      A valid <strong className="font-extrabold text-[#04244d]">Emirates ID</strong>{' '}
                      or Passport copy.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-[#e7d8a6]/75 bg-[#f6fbff] p-4 text-xs text-[#385b80] sm:text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                      aria-hidden="true"
                    />
                    <span>Your physical or digital health insurance card.</span>
                  </li>
                  <li className="flex items-start gap-3 rounded-2xl border border-[#e7d8a6]/75 bg-[#f6fbff] p-4 text-xs text-[#385b80] sm:text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                      aria-hidden="true"
                    />
                    <span>
                      A prescription or referral letter from your doctor (if required by your
                      policy).
                    </span>
                  </li>
                </ul>
              </section>
            </div>

            {/* Right Column: Verification Card */}
            <aside className="lg:col-span-5">
              <div className="royal-gold-dark rounded-[1.75rem] p-6 text-white shadow-2xl sm:rounded-[2rem] sm:p-8 lg:sticky lg:top-24">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#f5e29c]/40 bg-white/10 text-[#f5e29c]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-extrabold">Verify Your Coverage</h2>
                <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Our insurance desk team can confirm your tier, co-pay, and pre-authorization
                  requirements before you arrive.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-5 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Check on WhatsApp</span>
                  </a>
                  <a
                    href={phoneHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/book"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Calendar className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </div>
            </aside>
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
              href={whatsappHref}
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
      </div>
    </SmoothScroll>
  );
}