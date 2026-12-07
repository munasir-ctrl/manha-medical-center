'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/lib/content';

export function Testimonials() {
  return (
    <section className="section-pad lazy-section" aria-label="Patient testimonials">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Patient Stories
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
            Trusted by thousands of families
          </h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:mt-4 sm:gap-2">
            <div className="flex" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-warning text-warning sm:h-5 sm:w-5" />
              ))}
            </div>
            <span className="text-base font-semibold text-foreground sm:text-lg">4.9</span>
            <span className="text-xs text-muted-foreground sm:text-base">
              from 1,287 Google reviews
            </span>
          </div>
        </div>

        {/* Mobile: Horizontal swipe snap row | Tablet: 2-col grid | Desktop: 3-col grid */}
        <div className="mobile-snap-row mt-8 sm:mt-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: Math.min(i * 0.05, 0.2), duration: 0.25 }}
              className="card-hover flex min-w-[82vw] max-w-[350px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 md:min-w-0 md:max-w-none"
            >
              <div>
                <Quote className="h-7 w-7 text-primary/20 sm:h-8 sm:w-8" aria-hidden="true" />
                <p className="mt-2.5 text-sm leading-relaxed text-foreground/90 text-pretty sm:mt-3 sm:text-base">
                  {t.comment}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-border/50 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary sm:h-11 sm:w-11 sm:text-base">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-foreground sm:text-base">
                    {t.name}
                  </div>
                  <div className="truncate text-xs text-muted-foreground">{t.department}</div>
                </div>
                <div className="flex shrink-0" aria-label={`${t.rating} out of 5 stars`}>
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 fill-warning text-warning"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground md:hidden">
          Swipe sideways to read more patient stories →
        </p>
      </div>
    </section>
  );
}