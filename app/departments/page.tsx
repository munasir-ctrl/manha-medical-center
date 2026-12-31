import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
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
  Clock,
  type LucideIcon,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { departments } from '@/lib/departments';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Departments & Specialties',
  description:
    'Explore our medical and dental departments at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah — dentistry, orthodontics, pedodontics, diagnostic laboratory, Hijama therapy, general medicine, and more.',
  alternates: { canonical: absoluteUrl('/departments') },
  openGraph: {
    title: 'Departments & Specialties | Manha by Well Care Medical Center LLC',
    description:
      'Medical, dental, orthodontic, pediatric, laboratory, and Hijama departments in Commercial Muwailah, Sharjah.',
    url: absoluteUrl('/departments'),
    type: 'website',
  },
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
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Departments', url: '/departments' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment and check department availability.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e3cf93]/80">
          <div className="container-wide relative z-10 py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.85rem] p-5 shadow-[0_18px_48px_-24px_rgba(4,36,77,0.22)] sm:rounded-[2.35rem] sm:p-10">
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
                aria-hidden="true"
              />

              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#385b80]"
              >
                {breadcrumbItems.map((c, idx) => (
                  <span key={c.url} className="inline-flex items-center gap-2">
                    {idx > 0 && <span className="text-[#b88f1d]">/</span>}
                    {idx === breadcrumbItems.length - 1 ? (
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="transition-colors hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#e7d8a6]/80 pb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3cf93] bg-[#fdf8e7] px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#8d6912] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.address.area}, {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="mt-5 max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Departments &amp;{' '}
                  <span className="text-gradient">Clinical Specialties</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  Each department at {siteConfig.name} is staffed by licensed medical professionals
                  for accurate diagnosis, calm visits, and direct UAE insurance coordination.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Departments Grid */}
        <main className="container-wide py-10 sm:py-16">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {departments.map((dept) => {
              const Icon = ICON_MAP[dept.icon] || Stethoscope;
              return (
                <Link
                  key={dept.slug}
                  href={`/departments/${dept.slug}`}
                  className="group block h-full rounded-[1.75rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#e3cf93]/85 bg-white p-6 shadow-[0_12px_32px_-16px_rgba(4,36,77,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-[0_20px_42px_-16px_rgba(4,36,77,0.22)] sm:p-7">
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e5c972] to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />

                    <div>
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e6d296] bg-gradient-to-br from-[#04244d] to-[#0a3c78] text-[#f5e29c] shadow-inner transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                        </div>
                        <span className="inline-flex items-center rounded-full border border-[#e5cf93]/90 bg-[#fdf8e7] px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#8d6912] uppercase">
                          Specialty
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-extrabold tracking-tight text-[#04244d] transition-colors duration-200 group-hover:text-[#074799] sm:text-xl">
                        {dept.name}
                      </h2>
                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#47627e] sm:text-sm">
                        {dept.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#efe4c2] pt-4 text-xs font-bold tracking-wide text-[#04244d] sm:text-sm">
                      <span className="transition-colors group-hover:text-[#9b7416]">
                        Explore department
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fdf8e7] text-[#9b7416] transition-all duration-300 group-hover:bg-[#04244d] group-hover:text-[#f5e29c]">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </main>

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/60 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Not sure which department to book?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Contact our reception desk and we will connect you with the right specialist. Open{' '}
                {siteConfig.days}, {siteConfig.time}.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Mobile sticky bar */}
        <div className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#e7d8a6]/80 bg-white/95 px-4 pt-2.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="royal-gold-pill flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-bold text-[#04244d]"
            >
              <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}