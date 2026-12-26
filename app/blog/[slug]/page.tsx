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
    `Hello ${siteConfig.name}, I read your article "${article.title}" and would like to book a consultation.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Header */}
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide max-w-5xl py-10 sm:py-14">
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

            <header className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                {article.category}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight text-[#0f366e] sm:text-4xl lg:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                {article.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e4edf2] pt-4 text-xs font-medium text-[#5d738a] sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
                  <span className="tabular-nums">{article.readingTime} min read</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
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
        </section>

        {/* Body */}
        <article className="container-wide max-w-5xl py-10 sm:py-14">
          {/* Featured Image */}
          <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#dde9ef] bg-[#eef7fa] shadow-xs sm:mb-12">
            <Image
              src={article.image}
              alt={`${article.title} — ${siteConfig.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr] lg:gap-12">
            {/* Sticky Table of Contents */}
            <aside className="lg:sticky lg:top-24" aria-label="Table of Contents">
              <div className="rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-5">
                <h2 className="mb-3 text-xs font-bold tracking-wider text-[#0f366e] uppercase">
                  Contents
                </h2>
                <nav>
                  <ol className="space-y-1.5 text-sm">
                    {article.content.map((section, i) => (
                      <li key={`${section.heading}-${i}`}>
                        <a
                          href={`#section-${i}`}
                          className="flex items-start gap-2 rounded-lg px-2 py-1.5 leading-snug text-[#4f667d] transition hover:bg-white hover:text-[#0f366e]"
                        >
                          <span className="shrink-0 text-xs font-bold text-[#008ca0] tabular-nums">
                            {i + 1}.
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                    {normalizedFaqs.length > 0 && (
                      <li>
                        <a
                          href="#faqs"
                          className="flex items-start gap-2 rounded-lg px-2 py-1.5 leading-snug text-[#4f667d] transition hover:bg-white hover:text-[#0f366e]"
                        >
                          <span className="shrink-0 text-xs font-bold text-[#008ca0] tabular-nums">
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
            <div className="min-w-0 space-y-6 sm:space-y-8">
              {article.content.map((section, i) => (
                <section
                  key={`${section.heading}-${i}`}
                  id={`section-${i}`}
                  className="scroll-mt-24 rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8"
                >
                  <h2 className="font-display mb-3 text-xl font-bold tracking-tight text-[#0f366e] sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4f667d] sm:text-base">
                    {section.body}
                  </p>
                </section>
              ))}

              {/* Clinical Review Metadata */}
              <div className="space-y-1.5 rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-5 text-xs text-[#4f667d] sm:p-6 sm:text-sm">
                <p>
                  <strong className="font-semibold text-[#0f366e]">Last updated:</strong>{' '}
                  <time dateTime={article.dateModified}>
                    {new Date(article.dateModified).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </p>
                <p>
                  <strong className="font-semibold text-[#0f366e]">Medical reviewer:</strong>{' '}
                  {article.reviewer}
                </p>
                <p>
                  <strong className="font-semibold text-[#0f366e]">Author:</strong> {article.author}
                </p>
                <p>
                  <strong className="font-semibold text-[#0f366e]">Clinic:</strong>{' '}
                  {siteConfig.name} ({siteConfig.address.area}, {siteConfig.address.city},{' '}
                  {siteConfig.address.country})
                </p>
              </div>

              {/* FAQs */}
              {normalizedFaqs.length > 0 && (
                <section
                  id="faqs"
                  className="scroll-mt-24 rounded-2xl border border-[#dde9ef] bg-white p-6 sm:p-8"
                >
                  <h2 className="font-display mb-5 flex items-center gap-2.5 text-xl font-bold text-[#0f366e] sm:text-2xl">
                    <HelpCircle className="h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
                    <span>Frequently Asked Questions</span>
                  </h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {normalizedFaqs.map((faq, i) => (
                      <AccordionItem
                        key={`faq-${i}`}
                        value={`item-${i}`}
                        className="overflow-hidden rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 sm:px-5"
                      >
                        <AccordionTrigger className="min-h-[48px] py-3.5 text-left text-sm font-semibold text-[#0f366e] hover:no-underline sm:text-base">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 text-sm leading-relaxed text-[#4f667d]">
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
                  <section className="rounded-2xl border border-dashed border-[#cde0ea] bg-[#f7fafc] p-5 sm:p-6">
                    <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#5d738a] uppercase">
                      <Mic className="h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
                      <span>Common Patient Questions</span>
                    </h2>
                    <ul className="space-y-2 text-sm italic text-[#4f667d]">
                      {article.voiceSearchQuestions.map((q, i) => (
                        <li key={`vq-${i}`}>&ldquo;{q}&rdquo;</li>
                      ))}
                    </ul>
                  </section>
                )}

              <div>
                <Link
                  href="/blog"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#dde9ef] bg-white px-5 text-sm font-semibold text-[#0f366e] transition hover:border-[#2cc4d3] hover:bg-[#f7fafc]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to all articles</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Speak with our specialists
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Have questions about your symptoms or care options? Book a consultation in{' '}
                {siteConfig.address.area}, {siteConfig.address.city}.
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