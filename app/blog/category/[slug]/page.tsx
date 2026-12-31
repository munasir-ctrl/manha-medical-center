import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Award, Clock, MessageCircle, Phone } from 'lucide-react';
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
    `Hello ${siteConfig.name}, I would like to book an appointment related to ${cat.name}.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 py-8 sm:py-14">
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
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="max-w-3xl">
                <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" />
                  Blog Category • {siteConfig.address.city}
                </span>
                <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  <span className="text-gradient">{cat.name}</span>
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#385b80] sm:mt-4 sm:text-lg">
                  {cat.description}
                </p>
              </div>

              {/* Category Switcher */}
              <nav
                aria-label="Blog Categories"
                className="mobile-snap-row mt-6 justify-start gap-2 sm:mt-8 sm:flex-wrap sm:overflow-visible"
              >
                <Link
                  href="/blog"
                  className="royal-gold-pill flex min-h-[40px] shrink-0 snap-start items-center rounded-full bg-white px-4 text-xs font-bold text-[#385b80] transition hover:text-[#04244d] sm:min-h-[42px] sm:px-5 sm:text-sm"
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
                          ? 'bg-brand-gradient flex min-h-[40px] shrink-0 snap-start items-center rounded-full border border-[#f3d98b]/60 px-4 text-xs font-bold text-white shadow-sm sm:min-h-[42px] sm:px-5 sm:text-sm'
                          : 'royal-gold-pill flex min-h-[40px] shrink-0 snap-start items-center rounded-full bg-white px-4 text-xs font-bold text-[#385b80] transition hover:text-[#04244d] sm:min-h-[42px] sm:px-5 sm:text-sm'
                      }
                    >
                      {c.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-10 sm:py-16">
          {catArticles.length > 0 ? (
            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {catArticles.map((article) => (
                <Link key={article.slug} href={`/blog/${article.slug}`} className="group block">
                  <article className="royal-gold-pill card-hover flex h-full flex-col overflow-hidden rounded-2xl bg-white sm:rounded-3xl">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#edf8ff]">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="rounded-full border border-[#d4af37]/70 bg-white/95 px-3 py-1 text-[10px] font-extrabold text-[#04244d] shadow-xs backdrop-blur-sm sm:text-[11px]">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-grow flex-col p-4 sm:p-6">
                      <h2 className="font-display mb-2 line-clamp-2 text-base font-extrabold leading-snug text-[#04244d] transition-colors group-hover:text-[#0a68c7] sm:text-lg">
                        {article.title}
                      </h2>
                      <p className="mb-4 line-clamp-2 flex-grow text-xs leading-relaxed text-[#385b80] sm:mb-5 sm:text-sm">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between gap-2 border-t border-[#e7d8a6]/75 pt-3 text-xs font-semibold text-[#385b80] sm:pt-3.5">
                        <span className="truncate">{article.author}</span>
                        <span className="flex shrink-0 items-center gap-1 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                          <span>{article.readingTime} min read</span>
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="royal-gold-frame rounded-3xl p-8 text-center sm:p-10">
              <p className="font-display text-lg font-extrabold text-[#04244d]">
                No articles in {cat.name} yet
              </p>
              <p className="mt-1.5 text-sm text-[#385b80]">
                Our medical professionals are preparing new guides. Explore other health topics in
                the meantime.
              </p>
              <Link
                href="/blog"
                className="bg-brand-gradient mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#f3d98b]/45 px-5 text-sm font-bold text-white transition hover:brightness-110"
              >
                <ArrowLeft className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>Back to All Articles</span>
              </Link>
            </div>
          )}
        </main>

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/50 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Questions about {cat.name}?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Book an appointment at {siteConfig.name} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}. Open {siteConfig.days}, {siteConfig.time}.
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
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}