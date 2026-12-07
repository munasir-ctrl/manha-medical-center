import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, FileText, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { siteConfig } from '@/lib/site';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Insurance Partners & Direct Billing Coverage',
  description:
    'Check insurance coverage, direct billing, and pre-authorization requirements at Manha Medical Center (formerly Wellcare Medical Center) in Commercial Muwailah, Sharjah.',
  alternates: { canonical: '/insurance' },
  openGraph: {
    title: 'Insurance Partners & Coverage | Manha Medical Center Sharjah',
    description:
      'Direct insurance billing, TPA support, and claim checklist at Manha Medical Center in Commercial Muwailah, Sharjah.',
    url: '/insurance',
    type: 'website',
  },
};

export default function InsurancePage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Insurance', url: '/insurance' },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <main className="container-wide mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Direct Billing &amp; Pre-Approvals</span>
        </div>

        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
          Insurance Partners &amp; Coverage
        </h1>
        <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
          {siteConfig.name} (formerly Wellcare Medical Center) &gt; Insurance
        </p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-foreground/90 sm:mt-8 sm:space-y-8 sm:text-base">
          <p className="text-muted-foreground text-pretty">
            At {siteConfig.name} in Commercial Muwailah, Sharjah, we strive to make quality
            healthcare accessible and affordable. We work with leading insurance providers and
            TPAs to ensure clear billing and coverage support for your family.
          </p>

          <section className="space-y-3 sm:space-y-4" aria-labelledby="accepted-networks-heading">
            <h2
              id="accepted-networks-heading"
              className="font-display text-lg font-semibold text-foreground sm:text-2xl"
            >
              Accepted Insurance Networks
            </h2>
            <p className="text-sm text-muted-foreground text-pretty sm:text-base">
              Please check with our reception or your insurance provider to confirm your specific
              network tier and policy coverage prior to your visit. Our team assists with direct
              billing inquiries and pre-authorizations.
            </p>
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-foreground">
                    Third-Party Administrators (TPAs):
                  </strong>{' '}
                  <span className="text-muted-foreground">
                    Support for major regional and international TPAs subject to plan network rules.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-foreground">Corporate Plans:</strong>{' '}
                  <span className="text-muted-foreground">
                    Coverage assistance for eligible employer and family health policies.
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-foreground">Direct Billing:</strong>{' '}
                  <span className="text-muted-foreground">
                    Available for eligible policies subject to prior approval from your insurer.
                  </span>
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-3 pt-1 sm:space-y-4 sm:pt-2" aria-labelledby="what-to-bring-heading">
            <h2
              id="what-to-bring-heading"
              className="flex items-center gap-2 font-display text-lg font-semibold text-foreground sm:text-2xl"
            >
              <FileText className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span>What to Bring for Insurance Claims</span>
            </h2>
            <ul className="space-y-2.5 pt-1">
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">
                  A valid <strong className="font-medium text-foreground">Emirates ID</strong> or
                  Passport copy.
                </span>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">
                  Your physical or digital health insurance card.
                </span>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-card/70 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">
                  A prescription or referral letter from your doctor (if required by your policy).
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:mt-8 sm:rounded-3xl sm:p-8">
            <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
              Have Questions About Your Coverage?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Our insurance desk team can help you verify your coverage details. Call us directly at{' '}
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {siteConfig.phoneDisplay}
              </a>{' '}
              or book an appointment online.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.99] sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Insurance Desk</span>
              </a>
              <Link
                href="/book"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.99] sm:w-auto"
              >
                <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
    </div>
  );
}