import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { articles, blogCategories } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { Sparkles, Clock, Calendar, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Health Blog — Expert Medical Insights',
  description:
    'Medically reviewed health articles from Manha by Well Care Medical Center LLC specialists in Commercial Muwailah, Sharjah. Topics include dental care, pediatrics, women’s health, lab checkups, and Hijama wellness.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Health Blog — Expert Medical Insights | Manha by Well Care Medical Center LLC',
    description:
      'Medically reviewed health articles from Manha by Well Care Medical Center LLC specialists covering family health, pediatrics, dental care, and wellness in Sharjah.',
    url: '/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Health Blog — Expert Medical Insights | Manha by Well Care Medical Center LLC',
    description:
      'Medically reviewed health articles from Manha by Well Care Medical Center LLC specialists in Sharjah.',
  },
};

export default function BlogPage() {
  const featured = articles.filter((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
  ];

  const blogCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Health Blog — Expert Medical Insights | ${siteConfig.name}`,
    description:
      'Medically reviewed health articles from Manha by Well Care Medical Center LLC specialists in Commercial Muwailah, Sharjah, UAE.',
    url: absoluteUrl('/blog'),
    about: {
      '@id': `${absoluteUrl('/')}#clinic`,
    },
    hasPart: articles.map((article) => ({
      '@type': 'MedicalWebPage',
      headline: article.title,
      url: absoluteUrl(`/blog/${article.slug}`),
      author: {
        '@type': 'Person',
        name: article.author,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <main className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10">
          {/* Header */}
          <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
            <span className="bg-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Health Blog &amp; Patient Guides • Sharjah</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              Expert health insights, <span className="text-gradient">medically reviewed</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-xl">
              Clear, doctor-written guides for families in Commercial Muwailah, Sharjah covering
              dental care, pediatrics, women&apos;s health, preventive screening, and Hijama.
            </p>
          </header>

          {/* Categories Filter Strip (Swipeable on mobile, wrapped on tablet/desktop) */}
          <nav
            aria-label="Blog Categories"
            className="mobile-snap-row mb-10 justify-start gap-2 sm:mb-16 sm:flex-wrap sm:justify-center sm:overflow-visible"
          >
            {blogCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className="glass flex min-h-[44px] shrink-0 snap-start items-center rounded-full px-4 py-2 text-xs font-medium text-foreground transition-all duration-200 hover:border-primary hover:text-primary active:scale-[0.98] sm:px-5 sm:text-sm"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Featured Articles */}
          {featured.length > 0 && (
            <section className="mb-12 sm:mb-16" aria-labelledby="featured-articles-heading">
              <h2
                id="featured-articles-heading"
                className="mb-5 font-display text-xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-3xl"
              >
                Featured articles
              </h2>
              <div className="mobile-snap-row md:grid md:grid-cols-3 md:gap-8">
                {featured.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className="group block min-w-[82vw] max-w-[350px] shrink-0 snap-center md:min-w-0 md:max-w-none"
                  >
                    <article className="card-hover glass flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 sm:rounded-3xl">
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 85vw, (max-width: 1200px) 33vw, 400px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute top-2.5 left-2.5 z-10 sm:top-3 sm:left-3">
                          <span className="rounded-full border border-border/50 bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-md sm:px-3 sm:text-xs">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-grow flex-col p-4 sm:p-6">
                        <h3 className="mb-2 font-display text-base font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary sm:mb-3 sm:text-xl">
                          {article.title}
                        </h3>
                        <p className="mb-4 flex-grow text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:mb-6 sm:text-sm">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-[11px] font-medium text-muted-foreground sm:pt-4 sm:text-xs">
                          <span className="truncate">{article.author}</span>
                          <span className="flex shrink-0 items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{article.readingTime} min read</span>
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
              <p className="mt-2.5 text-center text-[11px] font-medium text-muted-foreground md:hidden">
                Swipe sideways to browse featured articles →
              </p>
            </section>
          )}

          {/* All Articles */}
          {rest.length > 0 && (
            <section aria-labelledby="all-articles-heading">
              <h2
                id="all-articles-heading"
                className="mb-5 font-display text-xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-3xl"
              >
                All articles
              </h2>
              <div className="grid gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((article) => (
                  <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                    <article className="card-hover glass flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 sm:rounded-3xl">
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute top-2.5 left-2.5 z-10 sm:top-3 sm:left-3">
                          <span className="rounded-full border border-border/50 bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-md sm:px-3 sm:text-xs">
                            {article.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-grow flex-col p-4 sm:p-6">
                        <h3 className="mb-2 font-display text-base font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary sm:mb-3 sm:text-lg">
                          {article.title}
                        </h3>
                        <p className="mb-4 flex-grow text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:mb-6 sm:text-sm">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-[11px] font-medium text-muted-foreground sm:pt-4 sm:text-xs">
                          <span className="truncate">{article.author}</span>
                          <span className="flex shrink-0 items-center gap-1">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{article.readingTime} min read</span>
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Local Sharjah Visibility Callout */}
          <div className="glass mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/80 p-5 sm:mt-16 sm:flex-row sm:items-center sm:rounded-3xl sm:p-7">
            <div className="flex items-start gap-3.5">
              <div className="bg-primary-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground sm:text-base">
                  Need personalized medical advice in Sharjah?
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                  Visit {siteConfig.name} in Commercial Muwailah (near Med7 Pharmacy &amp; Nesto
                  Hypermarket) or book a visit online.
                </p>
              </div>
            </div>
            <Link
              href="/book"
              className="flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.99] sm:w-auto"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Now</span>
            </Link>
          </div>
        </div>
      </main>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogCollectionSchema) }}
      />
    </div>
  );
}