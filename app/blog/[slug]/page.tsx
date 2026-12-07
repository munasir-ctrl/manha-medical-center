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
  Sparkles,
  Mic,
} from 'lucide-react';
import { articles, getArticle } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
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
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: `${article.title} | ${siteConfig.name}`,
      description: pageDescription,
      url: `/blog/${article.slug}`,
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

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <article className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 max-w-4xl">
          {/* Header */}
          <header className="mb-6 text-center sm:mb-8">
            <span className="bg-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.category}</span>
            </span>
            <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          {/* Meta Bar */}
          <div className="glass mb-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-border/80 p-3.5 text-xs font-medium text-muted-foreground shadow-sm sm:mb-12 sm:gap-6 sm:p-4 sm:text-sm">
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="tabular-nums">{article.readingTime} min read</span>
            </span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              •
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                Published{' '}
                <time dateTime={article.datePublished}>
                  {new Date(article.datePublished).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </span>
            </span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              •
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="text-success h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reviewed by {article.reviewer}</span>
            </span>
          </div>

          {/* Featured Image */}
          <div className="card-hover glass relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl p-1.5 shadow-xl sm:mb-12 sm:rounded-3xl sm:p-2 sm:shadow-2xl">
            <Image
              src={article.image}
              alt={`${article.title} — ${siteConfig.name}`}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="rounded-xl object-cover sm:rounded-2xl"
            />
          </div>

          {/* Content with TOC Grid */}
          <div className="grid items-start gap-6 sm:gap-10 lg:grid-cols-[1fr_3fr]">
            {/* Table of Contents Sticky Sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-24" aria-label="Table of Contents">
              <div className="glass rounded-2xl border border-border/80 p-4 shadow-lg sm:p-5">
                <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground sm:mb-3">
                  Table of Contents
                </h2>
                <nav>
                  <ol className="space-y-1.5 text-xs sm:space-y-2.5 sm:text-sm">
                    {article.content.map((section, i) => (
                      <li key={`${section.heading}-${i}`}>
                        <a
                          href={`#section-${i}`}
                          className="flex min-h-[36px] items-start py-1 leading-snug text-muted-foreground transition-colors hover:text-primary"
                        >
                          <span className="mr-1.5 shrink-0 font-semibold text-primary">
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
                          className="flex min-h-[36px] items-start py-1 leading-snug text-muted-foreground transition-colors hover:text-primary"
                        >
                          <span className="mr-1.5 shrink-0 font-semibold text-primary">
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

            {/* Article Body Sections */}
            <div className="min-w-0 space-y-6 sm:space-y-10">
              {article.content.map((section, i) => (
                <section
                  key={`${section.heading}-${i}`}
                  id={`section-${i}`}
                  className="glass scroll-mt-24 rounded-2xl border border-border/80 p-5 shadow-sm sm:scroll-mt-28 sm:rounded-3xl sm:p-8"
                >
                  <h2 className="font-display mb-3 text-xl font-bold tracking-tight text-foreground sm:mb-4 sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                    {section.body}
                  </p>
                </section>
              ))}

              {/* Authority & Trust Metadata Box */}
              <div className="glass space-y-1.5 rounded-2xl border border-border/80 p-4 text-xs text-muted-foreground sm:p-6 sm:text-sm">
                <p>
                  <strong className="text-foreground">Last updated:</strong>{' '}
                  <time dateTime={article.dateModified}>
                    {new Date(article.dateModified).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </p>
                <p>
                  <strong className="text-foreground">Medical reviewer:</strong> {article.reviewer}
                </p>
                <p>
                  <strong className="text-foreground">Author:</strong> {article.author}
                </p>
                <p>
                  <strong className="text-foreground">Clinic:</strong> {siteConfig.name} (
                  {siteConfig.address.area}, {siteConfig.address.city}, {siteConfig.address.country})
                </p>
              </div>

              {/* FAQs Section */}
              {normalizedFaqs.length > 0 && (
                <section
                  id="faqs"
                  className="glass scroll-mt-24 rounded-2xl border border-border/80 p-5 sm:scroll-mt-28 sm:rounded-3xl sm:p-8"
                >
                  <h2 className="font-display mb-4 flex items-center gap-2.5 text-xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-2xl">
                    <HelpCircle className="h-5 w-5 shrink-0 text-primary sm:h-6 sm:w-6" aria-hidden="true" />
                    <span>Frequently asked questions</span>
                  </h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {normalizedFaqs.map((faq, i) => (
                      <AccordionItem
                        key={`faq-${i}`}
                        value={`item-${i}`}
                        className="overflow-hidden rounded-2xl border border-border/80 bg-background/50 px-4 sm:px-5"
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
                </section>
              )}

              {/* Voice Search / GEO Optimization Block */}
              {Array.isArray(article.voiceSearchQuestions) &&
                article.voiceSearchQuestions.length > 0 && (
                  <section className="glass rounded-2xl border border-dashed border-border/80 p-4 sm:p-6">
                    <h2 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground sm:mb-3">
                      <Mic className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>Common Voice &amp; AI Search Queries</span>
                    </h2>
                    <ul className="space-y-2 text-xs italic text-muted-foreground sm:text-sm">
                      {article.voiceSearchQuestions.map((q, i) => (
                        <li key={`vq-${i}`}>&ldquo;{q}&rdquo;</li>
                      ))}
                    </ul>
                  </section>
                )}

              {/* Back Button Navigation */}
              <div>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[46px] w-full rounded-xl active:scale-[0.99] sm:w-auto"
                >
                  <Link href="/blog">
                    <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                    <span>Back to all articles</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <CtaBanner />

      {/* Structured Data JSON-LD Schemas for Maximum SEO & GEO Performance */}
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
  );
}