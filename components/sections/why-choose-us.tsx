'use client';

import { motion } from 'framer-motion';
import { Award, Users, Clock, ShieldCheck, HeartPulse, Microscope } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Board-Certified Specialists',
    description:
      'Our 45+ doctors hold international qualifications and fellowships from leading institutions.',
  },
  {
    icon: Clock,
    title: 'Minimal Wait Times',
    description: 'Respected appointment scheduling means you are seen on time, every time.',
  },
  {
    icon: ShieldCheck,
    title: '30+ Insurance Partners',
    description:
      'In-network with all major UAE insurers. We handle pre-approvals so you do not have to.',
  },
  {
    icon: Microscope,
    title: 'Advanced Technology',
    description: 'From 3D imaging to laser dentistry, we invest in the latest medical technology.',
  },
  {
    icon: HeartPulse,
    title: 'Patient-First Philosophy',
    description:
      'Every decision is guided by what is best for you and your family — never by profit.',
  },
  {
    icon: Users,
    title: 'Family-Centered Care',
    description:
      'From newborns to seniors, your whole family receives continuity of care under one roof.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-pad lazy-section" aria-label="Why choose us">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Why Manha by Well Care Medical Center LLC
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
            The difference is in the details
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
            We have built Manha by Well Care Medical Center LLC around one principle: healthcare should feel as good as
            it is effective.
          </p>
        </div>

        {/* Mobile: Horizontal swipe snap row | Tablet: 2-col grid | Desktop: 3-col grid */}
        <div className="mobile-snap-row mt-8 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.article
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: Math.min(i * 0.04, 0.2), duration: 0.25 }}
              className="card-hover flex h-full min-w-[78vw] max-w-[330px] shrink-0 snap-center flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors active:border-primary/40 sm:min-w-0 sm:max-w-none sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-12 sm:w-12">
                <r.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground sm:text-lg">{r.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground text-pretty sm:mt-2 sm:text-sm">
                {r.description}
              </p>
            </motion.article>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground sm:hidden">
          Swipe sideways to explore why families choose Manha by Well Care Medical Center LLC →
        </p>
      </div>
    </section>
  );
}