import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the multidisciplinary healthcare team at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah. Explore open positions for doctors, nurses, and administration.',
  alternates: { canonical: absoluteUrl('/careers') },
  openGraph: {
    title: 'Careers | Manha by Well Care Medical Center LLC',
    description:
      'Build your healthcare career with our medical, dental, and administrative team in Commercial Muwailah, Sharjah.',
    url: absoluteUrl('/careers'),
    type: 'website',
  },
};

const OPEN_POSITIONS = [
  {
    title: 'General Practitioner (GP)',
    department: 'General Medicine',
    type: 'Full-time',
    location: 'Commercial Muwailah, Sharjah',
    description:
      'We are looking for a dedicated General Practitioner to provide primary medical care, diagnose illnesses, and manage treatment plans for our patients.',
  },
  {
    title: 'Specialist Pediatrician',
    department: 'Pediatrics',
    type: 'Full-time',
    location: 'Commercial Muwailah, Sharjah',
    description:
      'Seeking an experienced Pediatrician to offer compassionate healthcare services for infants, children, and adolescents.',
  },
  {
    title: 'Licensed Dental Nurse / Assistant',
    department: 'Dental Care',
    type: 'Full-time',
    location: 'Commercial Muwailah, Sharjah',
    description:
      'Looking for a certified dental assistant to support our dental surgeons, maintain hygiene standards, and assist patients during procedures.',
  },
  {
    title: 'Front Desk Receptionist / Patient Relations',
    department: 'Administration',
    type: 'Full-time',
    location: 'Commercial Muwailah, Sharjah',
    description:
      'Friendly and organized communicator needed to manage patient check-ins, appointment bookings, and inquiries with a welcoming attitude.',
  },
];

const PERKS = [
  {
    title: 'Growth & Learning',
    description:
      'Opportunities for professional development and continuous medical education.',
  },
  {
    title: 'Patient-First Culture',
    description:
      'Work alongside licensed specialists committed to clinical excellence.',
  },
  {
    title: 'Prime Location',
    description:
      'Based in vibrant Commercial Muwailah, Sharjah with easy accessibility.',
  },
];

export default function CareerPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Careers', url: '/careers' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to inquire about current career opportunities.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2.25rem] sm:p-9">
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
                    {idx > 0 && <span>/</span>}
                    {idx === breadcrumbItems.length - 1 ? (
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/75 pb-3.5">
                <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.address.area}, {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Join Our <span className="text-gradient">Healthcare Family</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  Build a rewarding career with a compassionate multidisciplinary team dedicated to
                  delivering clinical excellence at {siteConfig.name}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="container-wide py-10 sm:py-16">
          {/* Why Join Us */}
          <section className="royal-gold-frame mb-10 rounded-3xl p-5 sm:mb-14 sm:p-8">
            <p className="text-[11px] font-extrabold tracking-widest text-[#0a68c7] uppercase sm:text-xs">
              Clinic Culture
            </p>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[#04244d] sm:text-3xl">
              Why Work With Us?
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#385b80] sm:text-base">
              At {siteConfig.name}, every team member plays a vital role in ensuring our patients
              receive respectful, top-tier medical attention. We foster a collaborative, professional,
              and supportive work environment that encourages growth and excellence.
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-3 sm:gap-5">
              {PERKS.map((perk) => (
                <div
                  key={perk.title}
                  className="royal-gold-pill flex items-start gap-3 rounded-2xl bg-white p-4 sm:p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[#04244d] sm:text-base">
                      {perk.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Open Positions */}
          <section className="mb-12 sm:mb-16">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-widest text-[#0a68c7] uppercase sm:text-xs">
                  <Briefcase className="h-3.5 w-3.5 text-[#d4af37]" />
                  Open Roles
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#04244d] sm:text-3xl">
                  Current Openings
                </h2>
              </div>
              <span className="rounded-full border border-[#d4af37]/60 bg-[#fff9e4] px-3 py-1 text-xs font-bold text-[#04244d] tabular-nums">
                {OPEN_POSITIONS.length} roles
              </span>
            </div>

            <div className="space-y-4">
              {OPEN_POSITIONS.map((job) => (
                <article
                  key={job.title}
                  className="royal-gold-pill card-hover flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-5 sm:flex-row sm:items-center sm:rounded-3xl sm:p-6"
                >
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#d4af37]/60 bg-[#fff9e4] px-2.5 py-0.5 text-[10px] font-extrabold text-[#04244d] uppercase sm:text-[11px]">
                        {job.department}
                      </span>
                      <span className="text-[11px] font-semibold text-[#0a68c7] sm:text-xs">
                        {job.type}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#04244d] sm:text-xl">
                      {job.title}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                      <span>{job.location}</span>
                    </p>
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {job.description}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="bg-brand-gradient inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 px-5 text-sm font-bold text-white transition hover:brightness-110 sm:w-auto"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </main>

        {/* Royal Gold-Finished HR Callout Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/50 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Don&apos;t see your role listed?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                We are always looking for exceptional medical professionals, nurses, and
                administrative staff. Send your CV and cover letter directly to our HR team.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href="mailto:info@manhamc.ae"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Submit Your CV</span>
              </a>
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
              <span>WhatsApp</span>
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