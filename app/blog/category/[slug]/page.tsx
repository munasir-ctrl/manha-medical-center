import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Clock, MessageCircle, Phone } from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { blogCategories, getArticlesByCategory } from '@/lib/blog';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = blogCategories.find((c) => c.slug === slug);
  if (!cat) return {};

  return {
    title: `${cat.name} — Health Blog | ${siteConfig.name}`,
    description: cat.description,
    alternates: { canonical: absoluteUrl(`/blog/category/${cat.slug}`) },
    openGraph: {
      title: `${cat.name} — Health Blog | ${siteConfig.name}`,
      description: cat.description,
      url: absoluteUrl(`/blog/category/${cat.slug}`),
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const cat = blogCategories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const catArticles = getArticlesByCategory(slug);
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: cat.name, url: `/blog/category/${cat.slug}` },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book a consultation related to ${cat.name}.`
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
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                Blog Category • {siteConfig.address.city}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                {cat.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                {cat.description}
              </p>
            </div>

            {/* Category Switcher */}
            <nav
              aria-label="Blog Categories"
              className="mobile-snap-row mt-8 justify-start gap-2 sm:flex-wrap sm:overflow-visible"
            >
              <Link
                href="/blog"
                className="flex min-h-[42px] shrink-0 snap-start items-center rounded-full border border-[#dde9ef] bg-white px-4 text-xs font-semibold text-[#4f667d] transition hover:border-[#2cc4d3] hover:text-[#0f366e] sm:px-5 sm:text-sm"
              >
                All Topics
              </Link>
              {blogCategories.map((c) => {
                const isActive = c.slug === cat.slug;
                return (
                  <Link
                    key={c.slug}
                    href={`/blog/category/${c.slug}`}
                    className={
                      isActive
                        ? 'flex min-h-[42px] shrink-0 snap-start items-center rounded-full bg-[#0f366e] px-4 text-xs font-semibold text-white shadow-sm sm:px-5 sm:text-sm'
                        : 'flex min-h-[42px] shrink-0 snap-start items-center rounded-full border border-[#dde9ef] bg-white px-4 text-xs font-semibold text-[#4f667d] transition hover:border-[#2cc4d3] hover:text-[#0f366e] sm:px-5 sm:text-sm'
                    }
                  >
                    {c.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-12 sm:py-16">
          {catArticles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catArticles.map((article) => (
                <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                  <article className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-[#dde9ef] bg-white">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#eef7fa]">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="rounded-full border border-[#dde9ef] bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0f366e] shadow-xs backdrop-blur-sm">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-grow flex-col p-5 sm:p-6">
                      <h2 className="font-display mb-2 line-clamp-2 text-lg font-bold leading-snug text-[#0f366e] transition-colors group-hover:text-[#008ca0]">
                        {article.title}
                      </h2>
                      <p className="mb-5 line-clamp-2 flex-grow text-sm leading-relaxed text-[#4f667d]">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between gap-2 border-t border-[#eef4f8] pt-3.5 text-xs font-medium text-[#5d738a]">
                        <span className="truncate">{article.author}</span>
                        <span className="flex shrink-0 items-center gap-1 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#008ca0]" aria-hidden="true" />
                          <span>{article.readingTime} min read</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-10 text-center">
              <p className="font-display text-lg font-bold text-[#0f366e]">
                No articles in {cat.name} yet
              </p>
              <p className="mt-1.5 text-sm text-[#4f667d]">
                Our clinical team is preparing new guides. Explore other health topics in the
                meantime.
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0f366e] px-5 text-sm font-semibold text-white transition hover:bg-[#17488e]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Articles</span>
              </Link>
            </div>
          )}
        </main>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Questions about {cat.name}?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Book a consultation at {siteConfig.name} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}. Open {siteConfig.days}, {siteConfig.time}.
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
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}