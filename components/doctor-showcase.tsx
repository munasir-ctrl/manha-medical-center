'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, MessageCircle } from 'lucide-react';
import { getWhatsAppHref, siteConfig } from '@/lib/site';

export interface DoctorCardItem {
  slug: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
  whatsappText?: string;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DoctorShowcase({ doctors }: { doctors: DoctorCardItem[] }) {
  return (
    <section id="doctors" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#dde9ef] pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#008ca0]">
            Medical Team • {siteConfig.address.area}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0f366e] md:text-4xl">
            Specialists focused on calm, lasting care.
          </h2>
        </div>
        <Link
          href="/doctors"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f366e] transition hover:text-[#008ca0]"
        >
          <span>View all specialists</span>
          <ArrowUpRight
            className="h-4 w-4 text-[#008ca0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Horizontal snap on mobile, airy 4-col grid on desktop */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-4">
        {doctors.map((doc, idx) => {
          const displayName = /^dr\.?\s+/i.test(doc.name) ? doc.name : `Dr. ${doc.name}`;
          const whatsappHref = getWhatsAppHref(
            doc.whatsappText ??
              `Hello ${siteConfig.name}, I would like to book an appointment with ${displayName}.`
          );

          return (
            <motion.article
              key={doc.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (idx % 4) * 0.06, ease: EASE }}
              className="group flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col md:w-auto md:max-w-none"
            >
              <Link
                href={`/doctors/${doc.slug}`}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#dde9ef] bg-[#eef7fa]"
              >
                <Image
                  src={doc.image}
                  alt={`${displayName} — ${doc.role} at ${siteConfig.name} ${siteConfig.address.city}`}
                  fill
                  sizes="(max-width: 768px) 78vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f366e]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0f366e]">
                    <Link href={`/doctors/${doc.slug}`} className="hover:text-[#008ca0]">
                      {displayName}
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#008ca0]">{doc.role}</p>
                  <p className="mt-1.5 text-xs text-[#4f667d] tabular-nums">
                    {doc.experience} • {doc.specialty}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#eef4f8] pt-3">
                  <Link
                    href={`/book?doctor=${doc.slug}`}
                    className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0f366e] px-3 text-xs font-semibold text-white transition hover:bg-[#17488e]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
                    <span>Book</span>
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${displayName}`}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3 text-xs font-semibold text-[#0e8a5f] transition hover:border-[#0e8a5f]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Chat</span>
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}