import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { siteConfig } from '@/lib/site';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { CalendarDays, Sparkles, ShieldCheck, ChevronDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: `Book your appointment at ${siteConfig.name} (formerly Wellcare Medical Center) in ${siteConfig.address.area}, ${siteConfig.address.city}. Open ${siteConfig.days} (${siteConfig.time}).`,
  alternates: { canonical: '/book' },
  openGraph: {
    title: `Book an Appointment | ${siteConfig.name}`,
    description: `Schedule an appointment with specialists at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}, UAE.`,
    url: '/book',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Book an Appointment | ${siteConfig.name}`,
    description: `Schedule your visit at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
  },
};

export default function BookPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Book Appointment', url: '/book' },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs items={breadcrumbItems} />

      <section className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 max-w-2xl">
          <div className="mb-7 text-center sm:mb-10">
            <span className="bg-primary-soft text-primary mb-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Fast Online Scheduling • {siteConfig.address.area}, {siteConfig.address.city}
              </span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              Book an <span className="text-gradient">appointment</span>
            </h1>
            <p className="mt-3 text-sm text-muted-foreground text-pretty sm:mt-4 sm:text-lg">
              Schedule your visit at {siteConfig.name} ({siteConfig.days}, {siteConfig.time}). We
              will confirm your request promptly with our care team.
            </p>
          </div>

          <form className="glass space-y-4 rounded-2xl border border-border/80 p-5 shadow-2xl sm:space-y-6 sm:rounded-3xl sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  required
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                  placeholder="Ahmed"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  required
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                  placeholder="Al Mansoori"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                  placeholder="+971 50 123 4567"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  Email <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="department"
                className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
              >
                Department
              </label>
              <div className="relative">
                <select
                  id="department"
                  name="department"
                  className="focus-ring min-h-[48px] w-full appearance-none rounded-xl border border-input bg-background/80 px-4 py-3 pr-10 text-base outline-none transition-all sm:text-sm"
                >
                  <option value="">Select a department</option>
                  {departments.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="doctor"
                className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
              >
                Preferred doctor{' '}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <div className="relative">
                <select
                  id="doctor"
                  name="doctor"
                  className="focus-ring min-h-[48px] w-full appearance-none rounded-xl border border-input bg-background/80 px-4 py-3 pr-10 text-base outline-none transition-all sm:text-sm"
                >
                  <option value="">Any available doctor</option>
                  {doctors.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name} — {d.title}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label
                  htmlFor="date"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  Preferred date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="time"
                  className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
                >
                  Preferred time
                </label>
                <div className="relative">
                  <select
                    id="time"
                    name="time"
                    className="focus-ring min-h-[48px] w-full appearance-none rounded-xl border border-input bg-background/80 px-4 py-3 pr-10 text-base outline-none transition-all sm:text-sm"
                  >
                    <option value="">Select a time</option>
                    <option>Morning (9:00 AM – 12:00 PM)</option>
                    <option>Afternoon (12:00 PM – 4:00 PM)</option>
                    <option>Evening (4:00 PM – 8:00 PM)</option>
                    <option>Late Evening (8:00 PM – 10:30 PM)</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="notes"
                className="mb-1.5 block text-sm font-semibold text-foreground sm:mb-2"
              >
                Reason for visit{' '}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                className="focus-ring w-full rounded-xl border border-input bg-background/80 px-4 py-3 text-base outline-none transition-all sm:text-sm"
                placeholder="Briefly describe your concern"
              />
            </div>

            <button
              type="submit"
              className="focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-primary/30 active:scale-[0.99]"
            >
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              <span>Confirm Appointment</span>
            </button>

            <p className="flex items-start justify-center gap-1.5 pt-1 text-center text-xs text-muted-foreground sm:items-center sm:pt-2">
              <ShieldCheck className="text-success mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
              <span>
                We will follow up promptly during clinic hours ({siteConfig.days}, {siteConfig.time}).
              </span>
            </p>
          </form>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
    </div>
  );
}