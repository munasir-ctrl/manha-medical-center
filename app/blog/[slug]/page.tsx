import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Clock,
  Calendar,
  CheckCircle2,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  Mic,
  Award,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { articles, getArticle } from '@/lib/blog';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  absoluteUrl,
  articleSchema,
  faqSchema,
  breadcrumbSchema,
  serializeJsonLd,
} from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const pageDescription = `${article.description} Reviewed by ${article.reviewer} at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`;

  return {
    title: article.title,
    description: pageDescription,
    alternates: { canonical: absoluteUrl(`/blog/${article.slug}`) },
    openGraph: {
      title: `${article.title} | ${siteConfig.name}`,
      description: pageDescription,
      url: absoluteUrl(`/blog/${article.slug}`),
      images: [{ url: article.image, width: 1200, height: 630, alt: article.title }],
      type: 'article',
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [article.author],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | ${siteConfig.name}`,
      description: pageDescription,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const combinedRawFaqs = [
    ...(Array.isArray(article.faqs) ? article.faqs : []),
    ...(Array.isArray(article.peopleAlsoAsk) ? article.peopleAlsoAsk : []),
  ];

  const normalizedFaqs = combinedRawFaqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  }));

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: article.title, url: `/blog/${article.slug}` },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I read your article "${article.title}" and would like to book an appointment.`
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
                      <span className="line-clamp-1 font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <header className="max-w-3xl">
                <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {article.category}
                </span>
                <h1 className="font-display mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#04244d] sm:text-4xl lg:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#385b80] sm:mt-4 sm:text-lg">
                  {article.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e7d8a6]/75 pt-4 text-xs font-semibold text-[#385b80] sm:mt-6 sm:text-sm">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                    <span className="tabular-nums">{article.readingTime} min read</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                    <time dateTime={article.datePublished}>
                      {new Date(article.datePublished).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e8a5f]" aria-hidden="true" />
                    <span>Reviewed by {article.reviewer}</span>
                  </span>
                </div>
              </header>
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="container-wide max-w-5xl py-8 sm:py-14">
          {/* Featured Image */}
          <div className="royal-gold-dark relative mb-7 aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] p-2 sm:mb-12 sm:rounded-3xl">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#f5e29c]/35">
              <Image
                src={article.image}
                alt={`${article.title} — ${siteConfig.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr] lg:gap-12">
            {/* Compact Mobile Strip / Sticky Desktop TOC */}
            <aside className="lg:sticky lg:top-24" aria-label="Table of Contents">
              <div className="royal-gold-pill rounded-2xl bg-white p-3.5 sm:p-5">
                <h2 className="mb-2.5 text-[11px] font-extrabold tracking-wider text-[#04244d] uppercase sm:mb-3 sm:text-xs">
                  Contents
                </h2>
                <nav>
                  <ol className="flex gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-hide lg:block lg:space-y-1.5 lg:overflow-visible lg:pb-0 lg:text-sm">
                    {article.content.map((section, i) => (
                      <li key={`${section.heading}-${i}`} className="shrink-0 lg:shrink">
                        <a
                          href={`#section-${i}`}
                          className="flex items-center gap-1.5 rounded-full border border-[#e7d8a6]/70 bg-[#f6fbff] px-3 py-1.5 font-semibold text-[#385b80] transition hover:bg-white hover:text-[#04244d] lg:items-start lg:gap-2 lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-2 lg:py-1.5 lg:font-normal lg:leading-snug"
                        >
                          <span className="shrink-0 text-xs font-bold text-[#b88f1d] tabular-nums">
                            {i + 1}.
                          </span>
                          <span className="whitespace-nowrap lg:whitespace-normal">
                            {section.heading}
                          </span>
                        </a>
                      </li>
                    ))}
                    {normalizedFaqs.length > 0 && (
                      <li className="shrink-0 lg:shrink">
                        <a
                          href="#faqs"
                          className="flex items-center gap-1.5 rounded-full border border-[#e7d8a6]/70 bg-[#f6fbff] px-3 py-1.5 font-semibold text-[#385b80] transition hover:bg-white hover:text-[#04244d] lg:items-start lg:gap-2 lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-2 lg:py-1.5 lg:font-normal lg:leading-snug"
                        >
                          <span className="shrink-0 text-xs font-bold text-[#b88f1d] tabular-nums">
                            {article.content.length + 1}.
                          </span>
                          <span>FAQs</span>
                        </a>
                      </li>
                    )}
                  </ol>
                </nav>
              </div>
            </aside>

            {/* Article Sections */}
            <div className="min-w-0 space-y-5 sm:space-y-7">
              {article.content.map((section, i) => (
                <section
                  key={`${section.heading}-${i}`}
                  id={`section-${i}`}
                  className="royal-gold-pill scroll-mt-24 rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8"
                >
                  <h2 className="font-display mb-2.5 text-lg font-extrabold tracking-tight text-[#04244d] sm:mb-3 sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
                    {section.body}
                  </p>
                </section>
              ))}

              {/* Clinical Review Metadata */}
              <div className="royal-gold-frame space-y-1.5 rounded-2xl p-5 text-xs text-[#385b80] sm:rounded-3xl sm:p-6 sm:text-sm">
                <p>
                  <strong className="font-extrabold text-[#04244d]">Last updated:</strong>{' '}
                  <time dateTime={article.dateModified}>
                    {new Date(article.dateModified).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </p>
                <p>
                  <strong className="font-extrabold text-[#04244d]">Medical reviewer:</strong>{' '}
                  {article.reviewer}
                </p>
                <p>
                  <strong className="font-extrabold text-[#04244d]">Author:</strong> {article.author}
                </p>
                <p>
                  <strong className="font-extrabold text-[#04244d]">Clinic:</strong>{' '}
                  {siteConfig.name} ({siteConfig.address.area}, {siteConfig.address.city},{' '}
                  {siteConfig.address.country})
                </p>
              </div>

              {/* FAQs */}
              {normalizedFaqs.length > 0 && (
                <section
                  id="faqs"
                  className="royal-gold-pill scroll-mt-24 rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8"
                >
                  <h2 className="font-display mb-4 flex items-center gap-2.5 text-lg font-extrabold text-[#04244d] sm:mb-5 sm:text-2xl">
                    <HelpCircle className="h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                    <span>Frequently Asked Questions</span>
                  </h2>
                  <Accordion type="single" collapsible className="space-y-2.5 sm:space-y-3">
                    {normalizedFaqs.map((faq, i) => (
                      <AccordionItem
                        key={`faq-${i}`}
                        value={`item-${i}`}
                        className="overflow-hidden rounded-xl border border-[#e7d8a6]/75 bg-[#f6fbff] px-4 sm:px-5"
                      >
                        <AccordionTrigger className="min-h-[48px] py-3.5 text-left text-sm font-bold text-[#04244d] hover:no-underline sm:text-base">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 text-sm leading-relaxed text-[#385b80]">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              )}

              {/* Voice Search / GEO Block */}
              {Array.isArray(article.voiceSearchQuestions) &&
                article.voiceSearchQuestions.length > 0 && (
                  <section className="rounded-2xl border border-dashed border-[#d4af37]/70 bg-[#fff9e4]/60 p-5 sm:p-6">
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#04244d] uppercase">
                      <Mic className="h-4 w-4 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                      <span>Common Patient Questions</span>
                    </h2>
                    <ul className="space-y-2 text-sm italic text-[#385b80]">
                      {article.voiceSearchQuestions.map((q, i) => (
                        <li key={`vq-${i}`}>&ldquo;{q}&rdquo;</li>
                      ))}
                    </ul>
                  </section>
                )}

              <div>
                <Link
                  href="/blog"
                  className="royal-gold-pill inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#04244d] transition hover:shadow-sm"
                >
                  <ArrowLeft className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
                  <span>Back to all articles</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/50 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Speak with our medical professionals
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Have questions about your symptoms or care options? Book an appointment in{' '}
                {siteConfig.address.area}, {siteConfig.address.city}.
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
              <Phone className="h-4 w-4 text-[#b88f1d]" />
              <span>Call</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema(article)) }}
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