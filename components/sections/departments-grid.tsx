'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Stethoscope,
  Smile,
  SmilePlus,
  Baby,
  HeartPulse,
  Sparkles,
  Activity,
  ShieldCheck,
  UserCheck,
  TestTube2,
  Award,
  Eye,
  Bone,
  Brain,
  Pill,
  Syringe,
  Microscope,
  type LucideIcon,
} from 'lucide-react';
import { departments } from '@/lib/departments';
import { Button } from '@/components/ui/button';

const ICON_MAP: Record<string, LucideIcon> = {
  Stethoscope,
  Smile,
  SmilePlus,
  Baby,
  HeartPulse,
  Sparkles,
  Activity,
  ShieldCheck,
  UserCheck,
  TestTube2,
  Award,
  Eye,
  Bone,
  Brain,
  Pill,
  Syringe,
  Microscope,
};

export function DepartmentsGrid() {
  return (
    <section className="section-pad lazy-section" aria-label="Our departments">
      <div className="container-wide">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Our Specialties
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
            Comprehensive care across every specialty
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-base">
            From family medicine to specialized care, our departments bring together expert doctors,
            advanced technology, and a patient-first philosophy.
          </p>
        </div>

        {/* Mobile: Horizontal swipe cards | Tablet: 2-col grid | Desktop: 3-col grid */}
        <div className="mobile-snap-row mt-8 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {departments.map((dept, i) => {
            const Icon = ICON_MAP[dept.icon] || Stethoscope;
            return (
              <motion.div
                key={dept.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: Math.min(i * 0.04, 0.2), duration: 0.25 }}
                className="min-w-[78vw] max-w-[330px] shrink-0 snap-center sm:min-w-0 sm:max-w-none"
              >
                <Link href={`/departments/${dept.slug}`} className="focus-ring group block h-full rounded-2xl">
                  <article className="card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                    <div
                      className="pointer-events-none absolute right-0 top-0 hidden h-32 w-32 -translate-y-12 translate-x-12 rounded-full bg-primary/5 transition-transform group-hover:scale-150 sm:block"
                      aria-hidden="true"
                    />
                    <div className="relative z-10">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:h-14 sm:w-14 sm:rounded-2xl">
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-foreground transition-colors group-hover:text-primary sm:mt-5 sm:text-xl">
                        {dept.shortName}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm">
                        {dept.tagline}
                      </p>
                    </div>

                    <div className="relative z-10 mt-4 flex min-h-[36px] items-center gap-1.5 border-t border-border/50 pt-3 text-xs font-semibold text-primary sm:text-sm">
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </article>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-muted-foreground sm:hidden">
          Swipe sideways to explore departments →
        </p>

        <div className="mt-7 text-center sm:mt-10">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="min-h-[48px] w-full rounded-xl active:scale-[0.99] sm:w-auto sm:px-7"
          >
            <Link href="/departments" className="flex items-center justify-center gap-2">
              <span>View all departments</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}