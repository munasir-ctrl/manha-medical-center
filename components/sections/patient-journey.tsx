'use client';

import { motion } from 'framer-motion';
import { Calendar, Search, Stethoscope, ClipboardCheck } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Find Your Doctor',
    description:
      'Search by specialty, condition, or availability to find the right specialist for your needs.',
  },
  {
    icon: Calendar,
    title: 'Book Online',
    description: 'Choose a convenient time and book your appointment in under 60 seconds.',
  },
  {
    icon: Stethoscope,
    title: 'Receive Expert Care',
    description:
      'Meet your doctor in a comfortable, modern environment with personalized attention.',
  },
  {
    icon: ClipboardCheck,
    title: 'Follow-Up & Support',
    description:
      'Access your records, results, and follow-up care through our digital health platform.',
  },
];

export function PatientJourney() {
  return (
    <section className="section-pad lazy-section bg-muted/30" aria-label="Patient journey">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Your Journey
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
            How patient care works at Manha by Well Care Medical Center LLC
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
            We&apos;ve designed every step to be simple, comfortable, and centered around you.
          </p>
        </div>

        <div className="relative mt-8 pt-2 sm:mt-14 lg:mt-16">
          {/* Connecting line */}
          <div
            className="pointer-events-none absolute top-10 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="mobile-snap-row gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: Math.min(i * 0.08, 0.25), duration: 0.25 }}
                className="relative min-w-[76vw] max-w-[300px] shrink-0 snap-center rounded-2xl border border-border/60 bg-card/70 p-5 text-center shadow-2xs sm:min-w-0 sm:max-w-none sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
              >
                <div className="shadow-card relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background ring-1 ring-border sm:h-20 sm:w-20">
                  <step.icon className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
                  <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-xs sm:h-7 sm:w-7 sm:text-xs">
                    {i + 1}
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground sm:mt-5 sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground text-pretty sm:mt-2 sm:text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground md:hidden">
            Swipe sideways to follow steps 1–4 →
          </p>
        </div>
      </div>
    </section>
  );
}