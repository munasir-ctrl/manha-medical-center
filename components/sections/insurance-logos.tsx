'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/site';

export function InsuranceLogos() {
  return (
    <section className="lazy-section py-8 sm:py-12" aria-label="Insurance partners">
      <div className="container-wide">
        <p className="text-center text-xs font-medium text-muted-foreground sm:text-sm">
          Accepted by 30+ leading insurance providers
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-x-8 sm:gap-y-4">
          {siteConfig.insurance.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: Math.min(i * 0.02, 0.25), duration: 0.2 }}
              className="rounded-xl border border-border/60 bg-card/70 px-3 py-1.5 text-xs font-semibold text-muted-foreground/80 shadow-2xs transition-all active:border-primary/40 active:bg-card active:text-foreground active:grayscale-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-lg sm:text-muted-foreground/60 sm:shadow-none sm:grayscale sm:hover:text-foreground sm:hover:grayscale-0"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}