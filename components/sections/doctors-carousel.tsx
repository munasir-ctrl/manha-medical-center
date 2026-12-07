'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Languages, Award, Clock } from 'lucide-react';
import { doctors } from '@/lib/doctors';
import { Button } from '@/components/ui/button';

const formatDisplayName = (name: string) =>
  /^dr\.?\s/i.test(name.trim()) ? name.trim() : `Dr. ${name.trim()}`;

export function DoctorsCarousel() {
  return (
    <section className="section-pad lazy-section bg-muted/30" aria-label="Meet our specialists">
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
              Our Team
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
              Meet our specialists
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
              Board-certified doctors with international training and a shared commitment to your
              wellbeing.
            </p>
          </div>
          <Button asChild variant="outline" className="min-h-[42px] shrink-0 rounded-xl">
            <Link href="/doctors" className="flex items-center gap-2">
              <span>All doctors</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile: Horizontal swipe snap row | Tablet+: Responsive multi-column grid */}
        <div className="mobile-snap-row mt-8 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {doctors.map((doc, i) => {
            const displayName = formatDisplayName(doc.name);

            return (
              <motion.div
                key={doc.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: Math.min(i * 0.04, 0.2), duration: 0.25 }}
                className="min-w-[78vw] max-w-[330px] shrink-0 snap-center sm:min-w-0 sm:max-w-none"
              >
                <Link href={`/doctors/${doc.slug}`} className="focus-ring group block h-full rounded-2xl">
                  <article className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted sm:aspect-[4/5]">
                      <img
                        src={doc.image}
                        alt={displayName}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <h3 className="font-display text-lg font-semibold leading-snug">
                          {displayName}
                        </h3>
                        <p className="mt-0.5 text-xs text-white/85 sm:text-sm">{doc.title}</p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1 rounded-md bg-secondary/70 px-2 py-1 font-medium">
                            <Award className="h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{doc.experience}+ yrs</span>
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-secondary/70 px-2 py-1 font-medium">
                            <Languages className="h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{doc.languages.length} langs</span>
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-start gap-1.5 text-xs text-muted-foreground">
                          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span className="line-clamp-2">{doc.availability}</span>
                        </div>
                      </div>

                      <div className="mt-3.5 flex min-h-[36px] items-center justify-between border-t border-border/50 pt-3 text-sm font-semibold text-primary">
                        <span>View profile</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground sm:hidden">
          Swipe sideways to meet all specialists →
        </p>
      </div>
    </section>
  );
}