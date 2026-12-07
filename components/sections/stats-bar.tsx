'use client';

import { motion } from 'framer-motion';
import { CountUp } from '@/components/count-up';
import { siteConfig } from '@/lib/site';

export function StatsBar() {
  return (
    <section
      className="lazy-section border-y border-border bg-muted/30"
      aria-label="Key statistics"
    >
      <div className="container-wide grid grid-cols-2 gap-3.5 py-8 sm:gap-8 sm:py-12 md:grid-cols-4 lg:py-16">
        {siteConfig.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: Math.min(i * 0.06, 0.24), duration: 0.25 }}
            className="rounded-2xl border border-border/60 bg-card/70 p-4 text-center shadow-2xs sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
          >
            <div className="font-display text-2xl font-bold tabular-nums tracking-tight text-primary sm:text-4xl md:text-5xl">
              <CountUp end={stat.value} suffix={stat.suffix} />
            </div>
            <div className="mt-1.5 text-xs font-medium leading-snug text-muted-foreground sm:mt-2 sm:text-sm md:text-base">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}