'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Calendar, ArrowRight } from 'lucide-react';
import { healthPackages } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HealthPackages() {
  return (
    <section className="section-pad lazy-section" aria-label="Health packages">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Health Packages
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
            Preventive care packages for every need
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
            Comprehensive health screening packages designed to keep you and your family healthy, at
            transparent prices.
          </p>
        </div>

        {/* Mobile: Horizontal swipe snap row (pt-4 prevents Most Popular pill clipping) | Tablet: 2-col | Desktop: 4-col */}
        <div className="mobile-snap-row mt-6 pt-4 sm:mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {healthPackages.map((pkg, i) => (
            <motion.article
              key={pkg.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: Math.min(i * 0.05, 0.2), duration: 0.25 }}
              id={pkg.slug}
              className={cn(
                'card-hover relative flex min-w-[82vw] max-w-[350px] shrink-0 snap-center flex-col rounded-2xl border bg-card p-5 shadow-sm sm:p-6 md:min-w-0 md:max-w-none',
                pkg.popular ? 'border-primary ring-1 ring-primary/20 shadow-md' : 'border-border'
              )}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3.5 py-1 text-[11px] font-semibold tracking-wide text-primary-foreground shadow-sm sm:px-4 sm:text-xs">
                  Most Popular
                </div>
              )}

              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground sm:text-lg">{pkg.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {pkg.description}
                </p>

                <div className="mt-4 flex flex-wrap items-baseline gap-2 border-b border-border/50 pb-4">
                  <span className="font-display text-2xl font-bold text-primary sm:text-3xl">
                    AED {pkg.price}
                  </span>
                  {pkg.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through sm:text-sm">
                      AED {pkg.originalPrice}
                    </span>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 sm:mt-5">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-relaxed sm:text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className={f.endsWith(':') ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className="mt-6 min-h-[48px] w-full rounded-xl font-semibold active:scale-[0.99]"
                variant={pkg.popular ? 'default' : 'outline'}
              >
                <Link href={`/book?package=${pkg.slug}`} className="flex items-center justify-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>Book Now</span>
                </Link>
              </Button>
            </motion.article>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground md:hidden">
          Swipe sideways to compare health packages →
        </p>

        <div className="mt-7 text-center sm:mt-10">
          <Button
            asChild
            variant="ghost"
            className="min-h-[44px] w-full rounded-xl sm:w-auto sm:px-6"
          >
            <Link href="/health-packages" className="flex items-center justify-center gap-2">
              <span>Compare all packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}