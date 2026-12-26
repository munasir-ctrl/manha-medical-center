'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

interface Crumb {
  name: string;
  url: string;
}

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  children: React.ReactNode;
  ctaTitle?: string;
  ctaSubtitle?: string;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PageShell({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  ctaTitle = 'Ready to schedule your visit?',
  ctaSubtitle = 'Book online or message our Sharjah reception team for direct insurance verification.',
}: PageShellProps) {
  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like assistance with an appointment.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#5d738a]">
              {crumbs.map((c, idx) => (
                <span key={c.url} className="inline-flex items-center gap-2">
                  {idx > 0 && <span>/</span>}
                  {idx === crumbs.length - 1 ? (
                    <span className="font-semibold text-[#0f366e]">{c.name}</span>
                  ) : (
                    <Link href={c.url} className="hover:text-[#008ca0]">
                      {c.name}
                    </Link>
                  )}
                </span>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="max-w-3xl"
            >
              <p className="text-xs font-bold tracking-widest text-[#008ca0] uppercase">
                {eyebrow}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                {description}
              </p>
            </motion.div>
          </div>
        </section>

        <main className="container-wide py-12 sm:py-16">{children}</main>

        <section className="border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white">
          <div className="container-wide flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{ctaTitle}</h2>
              <p className="mt-2 text-sm text-slate-200">{ctaSubtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#2cc4d3] px-5 text-sm font-semibold text-[#07162b] transition hover:bg-[#5cdce8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#2cc4d3]" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(crumbs)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}