import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import { siteConfig } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/schema';
import { Award, HeartPulse, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Manha by Well Care Medical Center LLC',
  description:
    'Learn about Manha by Well Care Medical Center LLC — a multidisciplinary medical clinic in Commercial Muwailah, Sharjah, UAE, serving families with compassionate, patient-centered care.',
  alternates: { canonical: '/about' },
};

const stats = [
  { icon: Users, value: '10+', label: 'Specialist Doctors' },
  { icon: Award, value: '3+', label: 'Years of Care' },
  { icon: HeartPulse, value: '10k+', label: 'Patients Served' },
  { icon: ShieldCheck, value: '20+', label: 'Insurance Partners' },
];

const coreValues = [
  {
    title: 'Compassion first',
    desc: 'Every patient is treated with dignity, empathy, and genuine care — never as a number.',
  },
  {
    title: 'Clinical excellence',
    desc: 'Our doctors hold international qualifications and continuously update their skills with the latest evidence-based medicine.',
  },
  {
    title: 'Accessible care',
    desc: 'We accept major insurance plans, offer transparent pricing, and maintain convenient clinic hours for busy families.',
  },
  {
    title: 'Family-centered',
    desc: 'From children to seniors, we care for your whole family under one roof with continuity and trust.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'About', url: '/about' },
        ]}
      />

      <section className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 max-w-4xl">
          {/* Section Header */}
          <div className="mb-8 text-center sm:mb-12 sm:text-left">
            <span className="bg-primary-soft mb-3 inline-block rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary sm:mb-4">
              Our Story &amp; Heritage
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              About <span className="text-gradient">Manha by Well Care Medical Center LLC</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-xl">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Hero Image with Glass Border Frame */}
          <div className="card-hover glass relative mb-8 aspect-[4/3] overflow-hidden rounded-2xl p-1.5 shadow-xl sm:mb-12 sm:aspect-[16/9] sm:rounded-3xl sm:p-2 sm:shadow-2xl">
            <img
              src="/manha-hero.jpg"
              alt="Manha by Well Care Medical Center LLC interior in Sharjah"
              className="h-full w-full rounded-xl object-cover sm:rounded-2xl"
            />
          </div>

          {/* Main Content Paragraphs */}
          <div className="glass mb-8 space-y-4 rounded-2xl border border-border/80 p-5 text-sm leading-relaxed text-muted-foreground shadow-lg text-pretty sm:mb-12 sm:space-y-6 sm:rounded-3xl sm:p-12 sm:text-lg sm:shadow-xl">
            <p>
              At {siteConfig.name}, compassionate care and advanced medical expertise come together
              to provide you and your family with exceptional healthcare services in Commercial
              Muwailah, Sharjah.
            </p>
            <p>
              Our dedicated team of skilled physicians, nurses, and support staff brings extensive
              experience to meet a wide range of healthcare needs. From general practitioners and
              dentists to specialists in pediatrics, gynecology, and orthodontics, we are here to
              deliver personalized, comprehensive care tailored to each patient.
            </p>
            <p>
              Our modern facility is designed with your comfort and safety in mind, equipped with
              up-to-date clinical technology to support accurate diagnoses and effective
              treatments. Every patient is treated with respect and compassion in a welcoming,
              supportive environment.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="mb-10 grid grid-cols-2 gap-3.5 sm:mb-16 sm:gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="card-hover glass rounded-2xl border border-border/80 p-4 text-center sm:p-6"
              >
                <div className="bg-primary-soft mb-2.5 inline-flex rounded-xl p-2.5 text-primary sm:mb-3 sm:p-3">
                  <s.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="font-display text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Core Values Section */}
          <div>
            <h2 className="mb-5 text-center font-display text-2xl font-bold tracking-tight text-foreground sm:mb-8 sm:text-left sm:text-3xl">
              Our core values
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              {coreValues.map((value) => (
                <div
                  key={value.title}
                  className="card-hover glass flex items-start gap-3.5 rounded-2xl border border-border/80 p-4 sm:gap-4 sm:p-6"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground text-pretty sm:text-sm">
                      {value.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
              { name: 'About', url: '/about' },
            ])
          ),
        }}
      />
    </div>
  );
}