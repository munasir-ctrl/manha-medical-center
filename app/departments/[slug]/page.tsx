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
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { departments, getDepartment } from '@/lib/departments';
import { getDoctorsByDepartment } from '@/lib/doctors';
import { getRelatedArticles } from '@/lib/blog';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '@/lib/site';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  absoluteUrl,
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
    alternates: { canonical: absoluteUrl(`/departments/${dept.slug}`) },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.name}`,
      description: pageDescription,
      url: absoluteUrl(`/departments/${dept.slug}`),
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

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment for ${dept.name}.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Header / Split Hero */}
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide py-12 sm:py-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#5d738a]"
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

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                  {dept.tagline}
                </p>
                <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                  {dept.name}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4f667d] sm:text-lg">
                  {dept.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/book"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-7 text-sm font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <Calendar className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#2cc4d3]/50 bg-[#eef9fb] px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#dff4f8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 px-3 text-sm font-semibold text-[#4f667d] hover:text-[#0f366e]"
                  >
                    <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                    <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#dde9ef] bg-[#eef7fa] shadow-xs">
                  <img
                    src={dept.image}
                    alt={`${dept.name} at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-12 sm:py-16">
          <div className="container-wide max-w-4xl">
            <div className="rounded-3xl border border-[#dde9ef] bg-[#f7fafc] p-6 sm:p-10">
              <h2 className="font-display mb-4 text-2xl font-bold tracking-tight text-[#0f366e] sm:text-3xl">
                About Our {dept.shortName} Department
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#4f667d] sm:text-base">
                {dept.longDescription.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Symptoms & Treatments */}
        <section className="border-y border-[#dde9ef] bg-[#f7fafc] py-12 sm:py-16">
          <div className="container-wide grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0]">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0f366e] sm:text-2xl">
                  When to See Us
                </h2>
              </div>
              <ul className="space-y-3">
                {dept.symptoms.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-[#4f667d]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#008ca0]"
                      aria-hidden="true"
                    />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0]">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0f366e] sm:text-2xl">
                  Treatments We Offer
                </h2>
              </div>
              <div className="space-y-3">
                {dept.treatments.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-xl border border-[#eef4f8] bg-[#f7fafc] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#0f366e]">{t.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4f667d] sm:text-sm">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Procedures & Technology */}
        <section className="py-12 sm:py-16">
          <div className="container-wide grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0]">
                  <Microscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0f366e] sm:text-2xl">
                  Procedures
                </h2>
              </div>
              <div className="space-y-3">
                {dept.procedures.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-xl border border-[#eef4f8] bg-[#f7fafc] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#0f366e]">{p.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4f667d] sm:text-sm">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0]">
                  <Microscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0f366e] sm:text-2xl">
                  Clinical Technology
                </h2>
              </div>
              <div className="space-y-3">
                {dept.technology.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-xl border border-[#eef4f8] bg-[#f7fafc] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#0f366e]">{t.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4f667d] sm:text-sm">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Department Specialists */}
        {docs.length > 0 && (
          <section className="border-y border-[#dde9ef] bg-[#f7fafc] py-12 sm:py-16">
            <div className="container-wide">
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                    Specialists
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#0f366e] sm:text-3xl">
                    Our {dept.shortName} Doctors
                  </h2>
                </div>
                <Link
                  href="/doctors"
                  className="hidden items-center gap-1 text-sm font-semibold text-[#0f366e] hover:text-[#008ca0] sm:inline-flex"
                >
                  <span>All doctors</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {docs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctors/${doc.slug}`}
                    className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-[#dde9ef] bg-white"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#eef7fa]">
                      <img
                        src={doc.image}
                        alt={`${doc.name}, ${doc.title} at ${siteConfig.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-base font-bold text-[#0f366e] group-hover:text-[#008ca0]">
                        {doc.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#008ca0]">{doc.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Insurance Accepted */}
        <section className="py-12">
          <div className="container-wide">
            <h2 className="font-display mb-4 flex items-center gap-2 text-xl font-bold text-[#0f366e] sm:text-2xl">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
              <span>Insurance Accepted for {dept.shortName}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {dept.insuranceAccepted.map((ins) => (
                <span
                  key={ins}
                  className="rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 py-2 text-xs font-semibold text-[#0f366e] sm:text-sm"
                >
                  {ins}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {normalizedFaqs.length > 0 && (
          <section className="border-t border-[#dde9ef] bg-[#f7fafc] py-12 sm:py-16">
            <div className="container-wide max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#008ca0] shadow-xs">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0f366e] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {normalizedFaqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="overflow-hidden rounded-xl border border-[#dde9ef] bg-white px-5"
                  >
                    <AccordionTrigger className="min-h-[48px] py-4 text-left text-sm font-semibold text-[#0f366e] hover:no-underline sm:text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-[#4f667d]">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="py-12 sm:py-16">
            <div className="container-wide">
              <h2 className="font-display mb-6 text-2xl font-bold text-[#0f366e] sm:text-3xl">
                Related Health Articles
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {related.map((article) => (
                  <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                    <article className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-[#dde9ef] bg-white">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#eef7fa]">
                        <img
                          src={article.image}
                          alt={article.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-grow flex-col p-5">
                        <h3 className="font-display mb-2 line-clamp-2 text-base font-bold leading-snug text-[#0f366e] group-hover:text-[#008ca0] sm:text-lg">
                          {article.title}
                        </h3>
                        <p className="line-clamp-2 flex-grow text-xs leading-relaxed text-[#4f667d] sm:text-sm">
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

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Book your {dept.shortName.toLowerCase()} appointment
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Our specialists at {siteConfig.name} in {siteConfig.address.area},{' '}
                {siteConfig.address.city} are open {siteConfig.days}, {siteConfig.time}.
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
    </SmoothScroll>
  );
}