import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  FileText,
  Phone,
  Calendar,
  CheckCircle2,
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
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Direct Billing &amp; Pre-Approvals</span>
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                Insurance Partners &amp; Coverage
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                At {siteConfig.name} in {siteConfig.address.area}, {siteConfig.address.city}, we
                work with leading UAE insurance providers and TPAs to simplify direct billing and
                pre-authorizations.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-12 sm:py-16">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="space-y-10 lg:col-span-7">
              {/* Accepted Networks */}
              <section aria-labelledby="accepted-networks-heading">
                <h2
                  id="accepted-networks-heading"
                  className="font-display text-2xl font-bold text-[#0f366e]"
                >
                  Accepted Insurance Networks
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4f667d] sm:text-base">
                  Coverage depends on your specific policy tier and network rules. Our reception
                  team is happy to verify eligibility before your visit.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {siteConfig.insurance.map((insurer) => (
                    <span
                      key={insurer}
                      className="rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 py-2 text-sm font-semibold text-[#0f366e]"
                    >
                      {insurer}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <strong className="font-semibold text-[#0f366e]">
                        Third-Party Administrators (TPAs):
                      </strong>{' '}
                      <span className="text-[#4f667d]">
                        Support for major regional and international TPAs subject to plan network
                        rules.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <strong className="font-semibold text-[#0f366e]">Corporate Plans:</strong>{' '}
                      <span className="text-[#4f667d]">
                        Coverage assistance for eligible employer and family health policies.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <strong className="font-semibold text-[#0f366e]">Direct Billing:</strong>{' '}
                      <span className="text-[#4f667d]">
                        Available for eligible policies subject to prior approval from your insurer.
                      </span>
                    </div>
                  </li>
                </ul>
              </section>

              {/* What to Bring */}
              <section aria-labelledby="what-to-bring-heading">
                <h2
                  id="what-to-bring-heading"
                  className="font-display flex items-center gap-2 text-2xl font-bold text-[#0f366e]"
                >
                  <FileText className="h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
                  <span>What to Bring for Insurance Claims</span>
                </h2>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-[#f7fafc] p-4 text-sm text-[#4f667d]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <span>
                      A valid <strong className="font-semibold text-[#0f366e]">Emirates ID</strong>{' '}
                      or Passport copy.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-[#f7fafc] p-4 text-sm text-[#4f667d]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <span>Your physical or digital health insurance card.</span>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl border border-[#dde9ef] bg-[#f7fafc] p-4 text-sm text-[#4f667d]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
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
              <div className="sticky top-24 rounded-3xl border border-[#dde9ef] bg-[#f7fafc] p-6 sm:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef9fb] text-[#008ca0]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0f366e]">
                  Verify Your Coverage
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4f667d]">
                  Our insurance desk team can confirm your tier, co-pay, and pre-authorization
                  requirements before you arrive.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-5 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Check on WhatsApp</span>
                  </a>
                  <a
                    href={phoneHref}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#dde9ef] bg-white px-5 text-sm font-semibold text-[#0f366e] transition hover:border-[#2cc4d3]"
                  >
                    <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/book"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#dde9ef] bg-white px-5 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb]"
                  >
                    <Calendar className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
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
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
        />
      </div>
    </SmoothScroll>
  );
}