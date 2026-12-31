import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  ArrowRight,
  Calendar,
  Clock,
  HelpCircle,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, faqSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQs)',
  description: `Answers to common questions about ${siteConfig.name} (formerly Wellcare Medical Center) in ${siteConfig.address.area}, ${siteConfig.address.city}. Hours, walk-ins, lab tests, appointments, and urgent care.`,
  alternates: { canonical: absoluteUrl('/faqs') },
  openGraph: {
    title: `Frequently Asked Questions | ${siteConfig.name}`,
    description: `Location, hours (${siteConfig.time}), appointments, laboratory tests, and walk-in care at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: absoluteUrl('/faqs'),
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Frequently Asked Questions | ${siteConfig.name}`,
    description: `Clinic hours, appointments, lab tests, and location details for ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
  },
};

const faqGroups = [
  {
    id: 'general',
    title: 'General Information',
    items: [
      {
        question: `Where is ${siteConfig.name} located?`,
        answer: `${siteConfig.name} (formerly Wellcare Medical Center) is located at ${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.country}.`,
      },
      {
        question: 'What are the clinic’s hours of operation?',
        answer: `Our clinic is open ${siteConfig.days}: ${siteConfig.time}.`,
      },
      {
        question: 'How can I contact the clinic to make an appointment?',
        answer: `You can call us directly at ${siteConfig.phoneDisplay}, message us on WhatsApp at ${siteConfig.whatsappDisplay}, or book online through our appointment page.`,
      },
      {
        question: 'Do you accept walk-in patients?',
        answer:
          'Yes, walk-in patients are welcome, though booking an appointment in advance is recommended to minimize wait times.',
      },
    ],
  },
  {
    id: 'scheduling',
    title: 'Appointments and Scheduling',
    items: [
      {
        question: 'How do I book an appointment with a specific doctor?',
        answer:
          'To book an appointment with a specific doctor, please call our reception, message us on WhatsApp, or use our online booking page to choose your preferred specialist and time slot.',
      },
      {
        question: 'Can I reschedule or cancel my appointment?',
        answer:
          'Yes, you can reschedule or cancel your appointment by contacting our clinic reception in advance.',
      },
      {
        question: 'Is there a fee for missed appointments?',
        answer:
          'Please contact the clinic directly for details regarding our cancellation and missed appointment policies.',
      },
    ],
  },
  {
    id: 'laboratory',
    title: 'Laboratory and Diagnostic Services',
    items: [
      {
        question: `Does ${siteConfig.name} provide laboratory testing?`,
        answer:
          'Yes, we offer a variety of laboratory tests and diagnostic services to support accurate diagnosis and effective treatment.',
      },
      {
        question: 'Do I need an appointment for laboratory tests?',
        answer:
          'You can contact our reception to check whether fasting or an advance appointment is required for your specific lab test.',
      },
      {
        question: 'How do I get my test results?',
        answer:
          'Test results can be collected from the clinic or shared according to your doctor’s instructions.',
      },
    ],
  },
  {
    id: 'emergency',
    title: 'Emergency and After-Hours Care',
    items: [
      {
        question: 'Do you offer emergency services?',
        answer:
          'Our medical team provides care for minor emergencies and non-life-threatening urgent conditions during clinic hours. For severe or life-threatening emergencies, please go to the nearest hospital emergency department.',
      },
      {
        question: 'What should I do if I need urgent care after hours?',
        answer: `Outside our operating hours (${siteConfig.days}: ${siteConfig.time}), please visit the nearest hospital emergency department.`,
      },
      {
        question: 'Can I contact the doctor for follow-up questions after my visit?',
        answer:
          'Yes, you can call the clinic reception for assistance with post-visit follow-up questions.',
      },
    ],
  },
];

export default function FAQsPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'FAQs', url: '/faqs' },
  ];

  const allFaqs = faqGroups.flatMap((group) => group.items);
  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I have a question about the clinic.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 max-w-5xl py-8 sm:py-14">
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
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  Patient Help • {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Frequently Asked <span className="text-gradient">Questions</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  Quick answers about visiting {siteConfig.name} in {siteConfig.address.area},{' '}
                  {siteConfig.address.city} — including hours, walk-ins, appointments, laboratory
                  tests, and urgent care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Groups */}
        <main className="container-wide max-w-5xl space-y-6 py-10 sm:space-y-8 sm:py-14">
          {faqGroups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`faq-group-${group.id}`}
              className="royal-gold-frame rounded-3xl p-5 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3 sm:mb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-white text-[#0a68c7] shadow-xs">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2
                  id={`faq-group-${group.id}`}
                  className="font-display text-lg font-extrabold text-[#04244d] sm:text-2xl"
                >
                  {group.title}
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-2.5 sm:space-y-3">
                {group.items.map((faq, idx) => (
                  <AccordionItem
                    key={faq.question}
                    value={`${group.id}-${idx}`}
                    className="royal-gold-pill overflow-hidden rounded-2xl bg-white px-4 sm:px-5"
                  >
                    <AccordionTrigger className="min-h-[48px] py-3.5 text-left text-sm font-bold text-[#04244d] hover:no-underline sm:py-4 sm:text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-xs leading-relaxed text-[#385b80] sm:text-sm">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}

          {/* Still Have a Question Card */}
          <section className="royal-gold-dark rounded-3xl p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">Still have a question?</h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-sky-100 sm:text-sm">
              At {siteConfig.name}, our team in {siteConfig.address.area}, {siteConfig.address.city}{' '}
              is ready to assist you with appointment requests, insurance inquiries, and general
              questions.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  Call {siteConfig.phoneDisplay}
                </span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Calendar className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </section>
        </main>

        {/* Royal Gold-Finished Bottom CTA Band */}
        <section className="relative overflow-hidden border-t border-[#d4af37]/50 bg-gradient-to-br from-[#031b3d] via-[#074799] to-[#00a8e8] py-12 text-white sm:py-16">
          <div
            className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1"
            aria-hidden="true"
          />
          <div className="container-wide relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Ready to schedule your visit?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100 sm:text-sm">
                Open {siteConfig.days}, {siteConfig.time} in {siteConfig.address.area},{' '}
                {siteConfig.address.city}.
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema(allFaqs)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
        />
      </div>
    </SmoothScroll>
  );
}