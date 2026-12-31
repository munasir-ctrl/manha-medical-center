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
  Award,
  Clock,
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
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Split Hero */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e3cf93]/80">
          <div className="container-wide relative z-10 py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.85rem] p-5 shadow-[0_18px_48px_-24px_rgba(4,36,77,0.22)] sm:rounded-[2.35rem] sm:p-10">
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
                    {idx > 0 && <span className="text-[#b88f1d]">/</span>}
                    {idx === breadcrumbItems.length - 1 ? (
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="transition-colors hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/80 pb-3.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3cf93] bg-[#fdf8e7] px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#8d6912] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {dept.tagline}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                    <span className="text-gradient">{dept.name}</span>
                  </h1>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#385b80] sm:text-lg">
                    {dept.description}
                  </p>

                  <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <Link
                      href="/book"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-7 text-sm font-extrabold text-[#04244d] shadow-[0_14px_30px_-10px_rgba(184,143,29,0.55)] transition hover:brightness-105"
                    >
                      <Calendar className="h-4 w-4 text-[#04244d]" aria-hidden="true" />
                      <span>Book Appointment</span>
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="royal-gold-pill inline-flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-bold text-[#04244d] transition hover:border-[#d4af37]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#0e8a5f]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={phoneHref}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 px-3 text-sm font-bold text-[#385b80] transition hover:text-[#04244d]"
                    >
                      <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
                      <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="royal-gold-dark relative aspect-[4/3] overflow-hidden rounded-3xl p-2 shadow-[0_20px_44px_-18px_rgba(4,36,77,0.45)]">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#f5e29c]/40">
                      <img
                        src={dept.image}
                        alt={`${dept.name} at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="py-11 sm:py-16">
          <div className="container-wide max-w-4xl">
            <div className="royal-gold-frame relative overflow-hidden rounded-3xl p-6 sm:p-10">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent"
                aria-hidden="true"
              />
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#8d6912] uppercase sm:text-xs">
                Department Overview
              </p>
              <h2 className="font-display mt-1.5 mb-4 text-2xl font-extrabold tracking-tight text-[#04244d] sm:text-3xl">
                About Our {dept.shortName} Department
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#385b80] sm:text-base">
                {dept.longDescription.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Symptoms & Treatments */}
        <section className="border-y border-[#e3cf93]/75 bg-gradient-to-b from-[#edf7ff] to-[#f5fbff] py-11 sm:py-16">
          <div className="container-wide grid gap-5 lg:grid-cols-2 lg:gap-8">
            <div className="royal-gold-pill relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(4,36,77,0.14)] sm:p-8">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent"
                aria-hidden="true"
              />
              <div className="mb-5 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                  When to See Us
                </h2>
              </div>
              <ul className="space-y-3">
                {dept.symptoms.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#052042]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b88f1d]"
                      aria-hidden="true"
                    />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="royal-gold-pill relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(4,36,77,0.14)] sm:p-8">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent"
                aria-hidden="true"
              />
              <div className="mb-5 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                  Treatments We Offer
                </h2>
              </div>
              <div className="space-y-3">
                {dept.treatments.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-2xl border border-[#e7d8a6]/75 bg-[#fdfbf4] p-4 transition-colors hover:border-[#d4af37]"
                  >
                    <h3 className="text-sm font-bold text-[#04244d]">{t.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Procedures & Technology */}
        <section className="bg-white py-11 sm:py-16">
          <div className="container-wide grid gap-5 lg:grid-cols-2 lg:gap-8">
            <div className="royal-gold-pill relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(4,36,77,0.14)] sm:p-8">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent"
                aria-hidden="true"
              />
              <div className="mb-5 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner">
                  <Microscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                  Procedures
                </h2>
              </div>
              <div className="space-y-3">
                {dept.procedures.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl border border-[#e7d8a6]/75 bg-[#fdfbf4] p-4 transition-colors hover:border-[#d4af37]"
                  >
                    <h3 className="text-sm font-bold text-[#04244d]">{p.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="royal-gold-pill relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_12px_32px_-16px_rgba(4,36,77,0.14)] sm:p-8">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent"
                aria-hidden="true"
              />
              <div className="mb-5 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner">
                  <Microscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                  Clinical Technology
                </h2>
              </div>
              <div className="space-y-3">
                {dept.technology.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-2xl border border-[#e7d8a6]/75 bg-[#fdfbf4] p-4 transition-colors hover:border-[#d4af37]"
                  >
                    <h3 className="text-sm font-bold text-[#04244d]">{t.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#385b80] sm:text-sm">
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
          <section className="border-y border-[#e3cf93]/75 bg-[#f5fbff] py-11 sm:py-16">
            <div className="container-wide">
              <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#8d6912] uppercase sm:text-xs">
                    Medical Professionals
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-extrabold text-[#04244d] sm:text-3xl">
                    Our {dept.shortName} Doctors
                  </h2>
                </div>
                <Link
                  href="/doctors"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#04244d] transition hover:text-[#9b7416] sm:text-sm"
                >
                  <span>All doctors</span>
                  <ArrowUpRight className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                {docs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/doctors/${doc.slug}`}
                    className="royal-gold-pill group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_-14px_rgba(4,36,77,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37] sm:rounded-3xl"
                  >
                    <div className="relative aspect-[4/4.4] overflow-hidden bg-gradient-to-br from-[#04244d]/10 to-[#fdf8e7]">
                      <img
                        src={doc.image}
                        alt={`${doc.name}, ${doc.title} at ${siteConfig.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-[#efe4c2] p-3.5 sm:p-4">
                      <h3 className="font-display line-clamp-1 text-sm font-extrabold text-[#04244d] group-hover:text-[#074799] sm:text-base">
                        {doc.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-[#8d6912] sm:text-xs">
                        {doc.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Insurance Accepted */}
        <section className="bg-white py-11">
          <div className="container-wide">
            <h2 className="font-display mb-4 flex items-center gap-2 text-xl font-extrabold text-[#04244d] sm:text-2xl">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
              <span>Insurance Accepted for {dept.shortName}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {dept.insuranceAccepted.map((ins) => (
                <span
                  key={ins}
                  className="inline-flex items-center rounded-full border border-[#e3cf93] bg-[#fdf8e7] px-4 py-2 text-xs font-bold text-[#04244d] sm:text-sm"
                >
                  {ins}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {normalizedFaqs.length > 0 && (
          <section className="border-t border-[#e3cf93]/75 bg-[#f5fbff] py-11 sm:py-16">
            <div className="container-wide max-w-3xl">
              <div className="mb-6 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#04244d] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {normalizedFaqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="royal-gold-pill overflow-hidden rounded-2xl bg-white px-5"
                  >
                    <AccordionTrigger className="min-h-[48px] py-4 text-left text-sm font-bold text-[#04244d] hover:no-underline sm:text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-[#385b80]">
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
          <section className="bg-white py-11 sm:py-16">
            <div className="container-wide">
              <h2 className="font-display mb-6 text-2xl font-extrabold text-[#04244d] sm:text-3xl">
                Related Health Articles
              </h2>
              <div className="grid gap-5 md:grid-cols-3">
                {related.map((article) => (
                  <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                    <article className="royal-gold-pill flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_-14px_rgba(4,36,77,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37] sm:rounded-3xl">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#edf8ff]">
                        <img
                          src={article.image}
                          alt={article.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-grow flex-col border-t border-[#efe4c2] p-5">
                        <h3 className="font-display mb-2 line-clamp-2 text-base font-extrabold leading-snug text-[#04244d] group-hover:text-[#074799] sm:text-lg">
                          {article.title}
                        </h3>
                        <p className="line-clamp-2 flex-grow text-xs leading-relaxed text-[#385b80] sm:text-sm">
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

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/60 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Book your {dept.shortName.toLowerCase()} appointment
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Our specialists at {siteConfig.name} in {siteConfig.address.area},{' '}
                {siteConfig.address.city} are open {siteConfig.days}, {siteConfig.time}.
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