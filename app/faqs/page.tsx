import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Calendar, MessageCircle, HelpCircle } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CtaBanner } from '@/components/cta-banner';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '@/lib/site';
import { breadcrumbSchema, faqSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQs)',
  description: `Answers to common questions about ${siteConfig.name} (formerly Wellcare Medical Center) in ${siteConfig.address.area}, ${siteConfig.address.city}. Hours, walk-ins, lab tests, appointments, and urgent care.`,
  alternates: { canonical: '/faqs' },
  openGraph: {
    title: `Frequently Asked Questions | ${siteConfig.name}`,
    description: `Location, hours (${siteConfig.time}), appointments, laboratory tests, and walk-in care at ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
    url: '/faqs',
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

  const uiBreadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'FAQs' },
  ];

  const allFaqs = faqGroups.flatMap((group) => group.items);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I have a question about the clinic.`
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <div className="container-wide pt-4">
        <Breadcrumbs items={uiBreadcrumbs} />
      </div>

      <main className="section-pad bg-radial-gradient relative flex-1">
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10 mx-auto max-w-4xl">
          <header className="mb-8 sm:mb-12">
            <span className="bg-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary">
              <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Patient Help &amp; Clinic Answers • {siteConfig.address.city}</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
              {siteConfig.name} (formerly Wellcare Medical Center) &gt; FAQs
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              Quick answers about visiting {siteConfig.name} in {siteConfig.address.area},{' '}
              {siteConfig.address.city}, {siteConfig.address.country} — including hours, walk-ins,
              appointments, laboratory tests, and urgent care.
            </p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            {faqGroups.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`faq-group-${group.id}`}
                className="glass rounded-2xl border border-border/80 p-5 shadow-sm sm:rounded-3xl sm:p-8"
              >
                <h2
                  id={`faq-group-${group.id}`}
                  className="font-display mb-4 text-lg font-bold text-foreground sm:mb-5 sm:text-2xl"
                >
                  {group.title}
                </h2>

                <Accordion type="single" collapsible className="space-y-3">
                  {group.items.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`${group.id}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-border/80 bg-background/60 px-4 sm:px-5"
                    >
                      <AccordionTrigger className="min-h-[48px] py-3.5 text-left text-sm font-semibold text-foreground hover:no-underline sm:py-4 sm:text-base">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ))}

            <section className="glass rounded-2xl border border-border/80 p-5 shadow-sm sm:rounded-3xl sm:p-8">
              <h2 className="font-display text-lg font-bold text-foreground sm:text-2xl">
                Still have a question?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground text-pretty sm:text-base">
                At {siteConfig.name}, our team in {siteConfig.address.area},{' '}
                {siteConfig.address.city} is ready to assist you with appointment requests,
                insurance inquiries, and general questions.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={getPhoneHref(siteConfig.phone)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.99] sm:w-auto"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    Call {siteConfig.phoneDisplay}
                  </span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.99] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>

                <Link
                  href="/book"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.99] sm:w-auto"
                >
                  <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema(allFaqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)) }}
      />
    </div>
  );
}