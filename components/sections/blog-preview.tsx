'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { articles } from '@/lib/blog';
import { Button } from '@/components/ui/button';

export function BlogPreview() {
  const featured = articles.filter((a) => a.featured).slice(0, 3);

  return (
    <section className="section-pad lazy-section bg-muted/30" aria-label="Health blog">
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
              Health Blog
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
              Expert health insights, medically reviewed
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
              Trusted articles written by our doctors and reviewed by specialists.
            </p>
          </div>
          <Button asChild variant="outline" className="min-h-[42px] shrink-0 rounded-xl">
            <Link href="/blog" className="flex items-center gap-2">
              <span>All articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mobile-snap-row mt-8 sm:mt-12 md:grid-cols-3 md:gap-6">
          {featured.map((article, i) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
              className="min-w-[82vw] max-w-[350px] shrink-0 snap-center md:min-w-0 md:max-w-none"
            >
              <Link href={`/blog/${article.slug}`} className="focus-ring group block h-full rounded-2xl">
                <article className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
                        {article.category}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:mt-2 sm:text-lg">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2 border-t border-border/50 pt-3 text-xs text-muted-foreground">
                      <span className="truncate font-medium text-foreground/80">{article.author}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">{article.readingTime} min read</span>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground md:hidden">
          Swipe sideways to browse more health articles →
        </p>
      </div>
    </section>
  );
}