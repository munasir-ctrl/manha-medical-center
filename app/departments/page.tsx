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
  type LucideIcon,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { departments } from '@/lib/departments';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Departments & Specialties',
  description:
    'Explore our medical and dental departments at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah — dentistry, orthodontics, diagnostic laboratory, Hijama therapy, general medicine, and more.',
  alternates: { canonical: absoluteUrl('/departments') },
  openGraph: {
    title: 'Departments & Specialties | Manha by Well Care Medical Center LLC',
    description:
      'Medical, dental, orthodontic, laboratory, and Hijama departments in Commercial Muwailah, Sharjah.',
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
    `Hello ${siteConfig.name}, I would like to inquire about your departments and book an appointment.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Header */}
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide py-12 sm:py-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#5d738a]"
            >
              {breadcrumbItems.map((c, idx) => (
                <span key={c.url} className="inline-flex items-center gap-2">
                  {idx > 0 && <span>/</span>}
                  {idx === breadcrumbItems.length - 1 ? (
                    <span className="font-semibold text-[#0f366e]">{c.name}</span>
                  ) : (
                    <Link href={c.url} className="hover:text-[#008ca0]">
                      {c.name}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                Our Specialties • {siteConfig.address.area}, {siteConfig.address.city}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                Departments &amp; Clinical Services
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                Each department at {siteConfig.name} is led by licensed specialists and equipped for
                accurate diagnosis, calm care, and direct UAE insurance coordination.
              </p>
            </div>
          </div>
        </section>

        {/* Departments Grid */}
        <main className="container-wide py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {departments.map((dept) => {
              const Icon = ICON_MAP[dept.icon] || Stethoscope;
              return (
                <Link
                  key={dept.slug}
                  href={`/departments/${dept.slug}`}
                  className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2cc4d3]"
                >
                  <article className="card-hover flex h-full flex-col justify-between rounded-2xl border border-[#dde9ef] bg-white p-6 transition-all sm:p-7">
                    <div>
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0] transition-colors group-hover:bg-[#0f366e] group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0f366e] transition-colors group-hover:text-[#008ca0]">
                        {dept.name}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4f667d]">
                        {dept.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#eef4f8] pt-4 text-sm font-semibold text-[#0f366e]">
                      <span className="group-hover:text-[#008ca0]">Explore department</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#008ca0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </main>

        {/* Bottom CTA Band */}
        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Not sure which department to book?
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                Contact our reception desk and we will connect you with the right specialist. Open{' '}
                {siteConfig.days}, {siteConfig.time}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2cc4d3] px-5 text-sm font-semibold text-[#07162b] transition hover:bg-[#5cdce8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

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