import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Check,
  Calendar,
  Phone,
  Activity,
  Stethoscope,
  Microscope,
  HelpCircle,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { departments, getDepartment } from '@/lib/departments';
import { getDoctorsByDepartment } from '@/lib/doctors';
import { getRelatedArticles } from '@/lib/blog';
import { siteConfig, getPhoneHref } from '@/lib/site';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  medicalSpecialtySchema,
  faqSchema,
  breadcrumbSchema,
  serializeJsonLd,
} from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dept = getDepartment(slug);
  if (!dept) return {};

  const pageTitle = `${dept.name} in Sharjah`;
  const pageDescription = `${dept.description} Available at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: `/departments/${dept.slug}` },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.name}`,
      description: pageDescription,
      url: `/departments/${dept.slug}`,
      images: [{ url: dept.image, alt: `${dept.name} at ${siteConfig.name}` }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pageTitle} | ${siteConfig.name}`,
      description: pageDescription,
      images: [dept.image],
    },
  };
}

export default async function DepartmentPage({ params }: PageProps) {
  const { slug } = await params;
  const dept = getDepartment(slug);
  if (!dept) notFound();

  const docs = getDoctorsByDepartment(dept.slug);
  const related = getRelatedArticles(dept.slug);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Departments', url: '/departments' },
    { name: dept.shortName, url: `/departments/${dept.slug}` },
  ];

  const normalizedFaqs = Array.isArray(dept.faqs)
    ? dept.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))
    : [];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="bg-radial-gradient relative overflow-x-clip py-10 sm:py-16 md:py-24">
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <span className="bg-primary-soft text-primary mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:mb-4">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dept.tagline}</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              {dept.name}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-6 sm:text-xl">
              {dept.description}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button
                asChild
                size="lg"
                className="min-h-[48px] w-full rounded-xl shadow-lg shadow-primary/25 active:scale-[0.99] sm:w-auto"
              >
                <Link href="/book" className="flex items-center justify-center gap-2">
                  <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-[48px] w-full rounded-xl active:scale-[0.99] sm:w-auto"
              >
                <a
                  href={getPhoneHref(siteConfig.phone)}
                  className="flex items-center justify-center gap-2"
                >
                  <Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="card-hover glass relative aspect-[4/3] overflow-hidden rounded-2xl p-1.5 shadow-xl sm:rounded-3xl sm:p-2 sm:shadow-2xl">
            <img
              src={dept.image}
              alt={`${dept.name} at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}`}
              className="h-full w-full rounded-xl object-cover sm:rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-pad">
        <div className="container-wide max-w-4xl">
          <div className="glass rounded-2xl border border-border/80 p-5 shadow-lg sm:rounded-3xl sm:p-12 sm:shadow-xl">
            <h2 className="font-display mb-4 text-xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-3xl">
              About our {dept.shortName.toLowerCase()} department in Sharjah
            </h2>
            <div className="space-y-3.5 text-sm leading-relaxed text-muted-foreground text-pretty sm:space-y-4 sm:text-lg">
              {dept.longDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms & Treatments Grid */}
      <section className="relative border-y border-border/50 bg-secondary/30 py-12 sm:py-20">
        <div className="container-wide grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* When to see us */}
          <div className="glass flex flex-col justify-between rounded-2xl border border-border/80 p-5 sm:rounded-3xl sm:p-10">
            <div>
              <div className="mb-4 flex items-center gap-3 sm:mb-6">
                <div className="bg-primary-soft text-primary rounded-xl p-2.5 sm:rounded-2xl sm:p-3">
                  <Activity className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  When to see us
                </h2>
              </div>
              <p className="mb-4 text-xs text-muted-foreground sm:mb-6 sm:text-base">
                Common symptoms and situations we treat in our {siteConfig.address.area} clinic:
              </p>
              <ul className="space-y-2.5 sm:space-y-3.5">
                {dept.symptoms.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 sm:gap-3">
                    <Check
                      className="text-success mt-0.5 h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-muted-foreground sm:text-base">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Treatments we offer */}
          <div className="glass flex flex-col justify-between rounded-2xl border border-border/80 p-5 sm:rounded-3xl sm:p-10">
            <div>
              <div className="mb-4 flex items-center gap-3 sm:mb-6">
                <div className="bg-primary-soft text-primary rounded-xl p-2.5 sm:rounded-2xl sm:p-3">
                  <Stethoscope className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  Treatments we offer
                </h2>
              </div>
              <p className="mb-4 text-xs text-muted-foreground sm:mb-6 sm:text-base">
                Comprehensive treatment options tailored for your family:
              </p>
              <div className="space-y-3 sm:space-y-4">
                {dept.treatments.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-xl border border-border/60 bg-background/55 p-4 sm:rounded-2xl sm:p-5"
                  >
                    <h3 className="mb-1 text-sm font-semibold text-foreground sm:text-base">
                      {t.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Procedures & Technology */}
      <section className="section-pad">
        <div className="container-wide grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* Procedures */}
          <div className="glass rounded-2xl border border-border/80 p-5 sm:rounded-3xl sm:p-10">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <div className="bg-primary-soft text-primary rounded-xl p-2.5 sm:rounded-2xl sm:p-3">
                <Microscope className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                Procedures
              </h2>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {dept.procedures.map((p) => (
                <div
                  key={p.name}
                  className="rounded-xl border border-border/60 bg-background/55 p-4 sm:rounded-2xl sm:p-5"
                >
                  <h3 className="mb-1 text-sm font-semibold text-foreground sm:text-base">
                    {p.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology */}
          <div className="glass rounded-2xl border border-border/80 p-5 sm:rounded-3xl sm:p-10">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <div className="bg-primary-soft text-primary rounded-xl p-2.5 sm:rounded-2xl sm:p-3">
                <Microscope className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                Technology
              </h2>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {dept.technology.map((t) => (
                <div
                  key={t.name}
                  className="rounded-xl border border-border/60 bg-background/55 p-4 sm:rounded-2xl sm:p-5"
                >
                  <h3 className="mb-1 text-sm font-semibold text-foreground sm:text-base">
                    {t.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {t.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      {docs.length > 0 && (
        <section className="border-y border-border/50 bg-secondary/30 py-12 sm:py-20">
          <div className="container-wide">
            <h2 className="font-display mb-6 text-xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-3xl">
              Our {dept.shortName.toLowerCase()} specialists
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/doctors/${doc.slug}`}
                  className="group focus-ring block h-full rounded-2xl sm:rounded-3xl"
                >
                  <div className="card-hover glass flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 sm:rounded-3xl">
                    <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                      <img
                        src={doc.image}
                        alt={`${doc.name}, ${doc.title} at ${siteConfig.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-6">
                      <h3 className="font-display text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                        {doc.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                        {doc.title}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Insurance Accepted */}
      <section className="py-10 sm:py-16">
        <div className="container-wide">
          <h2 className="font-display mb-4 flex items-center gap-2 text-xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-2xl">
            <ShieldCheck className="h-5 w-5 shrink-0 text-primary sm:h-6 sm:w-6" aria-hidden="true" />
            <span>Insurance accepted for {dept.shortName}</span>
          </h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {dept.insuranceAccepted.map((ins) => (
              <span
                key={ins}
                className="glass rounded-xl border border-border/80 px-3.5 py-2 text-xs font-medium text-foreground shadow-sm sm:px-5 sm:py-2.5 sm:text-sm"
              >
                {ins}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {normalizedFaqs.length > 0 && (
        <section className="border-t border-border/50 bg-secondary/30 py-12 sm:py-20">
          <div className="container-wide max-w-3xl">
            <div className="mb-6 flex items-center gap-3 sm:mb-8">
              <div className="bg-primary-soft text-primary rounded-xl p-2.5 sm:rounded-2xl sm:p-3">
                <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground sm:text-3xl">
                Frequently asked questions
              </h2>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {normalizedFaqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="glass overflow-hidden rounded-2xl border border-border/80 px-4 sm:px-5"
                >
                  <AccordionTrigger className="min-h-[48px] py-3.5 text-left text-sm font-semibold text-foreground hover:no-underline sm:py-4 sm:text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* Related articles */}
      {related.length > 0 && (
        <section className="section-pad">
          <div className="container-wide">
            <h2 className="font-display mb-5 text-xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-3xl">
              Related health articles
            </h2>
            <div className="grid gap-5 sm:gap-8 md:grid-cols-3">
              {related.map((article) => (
                <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                  <article className="card-hover glass flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 sm:rounded-3xl">
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-grow flex-col p-4 sm:p-6">
                      <h3 className="font-display mb-2 text-base font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary sm:mb-3 sm:text-lg">
                        {article.title}
                      </h3>
                      <p className="flex-grow text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:text-sm">
                        {article.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner
        title={`Book your ${dept.shortName.toLowerCase()} appointment`}
        subtitle={`Our specialists at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city} are ready to help.`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(medicalSpecialtySchema(dept)) }}
      />
      {normalizedFaqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema(normalizedFaqs)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
    </div>
  );
}