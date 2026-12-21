import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Stethoscope,
  Smile,
  SmilePlus,
  Baby,
  HeartPulse,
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
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Departments & Specialties',
  description:
    'Explore our 20+ medical departments at Manha by Well Care Medical Center LLC in Sharjah — family medicine, pediatrics, dentistry, women’s health, orthopedics, and more.',
  alternates: { canonical: '/departments' },
};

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

export default function DepartmentsPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={[{ name: 'Home', url: '/' }, { name: 'Departments', url: '/departments' }]} />

      <section className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div className="bg-grid-pattern/25 pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="container-wide relative z-10">
          {/* Header */}
          <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-16">
            <span className="bg-primary-soft text-primary mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Our Specialties
            </span>
            <h1 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Comprehensive care across <span className="text-gradient">every specialty</span>
            </h1>
            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-5 sm:text-lg lg:text-xl">
              Each department is staffed by board-certified specialists and equipped with advanced
              technology to deliver world-class care.
            </p>
          </div>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {departments.map((dept) => {
              const Icon = ICON_MAP[dept.icon] || Stethoscope;
              return (
                <Link
                  key={dept.slug}
                  href={`/departments/${dept.slug}`}
                  className="focus-ring group block h-full rounded-2xl sm:rounded-3xl"
                >
                  <article className="card-hover glass relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/80 p-5 shadow-md transition-all duration-300 sm:rounded-3xl sm:p-8 sm:shadow-xl lg:p-10">
                    <div
                      className="pointer-events-none absolute right-0 top-0 hidden h-40 w-40 -translate-y-14 translate-x-14 rounded-full bg-primary/10 blur-xl transition-transform duration-700 group-hover:scale-150 sm:block"
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="bg-primary-soft text-primary mb-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:mb-6 sm:h-16 sm:w-16 sm:rounded-2xl">
                        <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                      </div>
                      <h2 className="font-display mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary sm:mb-3 sm:text-2xl">
                        {dept.name}
                      </h2>
                      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:mb-6 sm:text-base">
                        {dept.description}
                      </p>
                    </div>

                    <div className="relative z-10 flex min-h-[40px] items-center justify-between border-t border-border/60 pt-3.5 text-sm font-semibold text-primary sm:pt-5">
                      <span>Learn more</span>
                      <div className="bg-primary-soft/50 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Departments', url: '/departments' },
            ])
          ),
        }}
      />
    </div>
  );
}