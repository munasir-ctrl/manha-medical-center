'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar } from 'lucide-react';

export interface DoctorCardItem {
  slug: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
  whatsappText?: string;
}

export function DoctorShowcase({ doctors }: { doctors: DoctorCardItem[] }) {
  return (
    <section id="doctors" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#dde9ef] pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#2cc4d3]">
            Medical Team
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#0f366e] md:text-4xl">
            Specialists focused on calm, lasting care.
          </h2>
        </div>
        <Link
          href="/doctors"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f366e] transition hover:text-[#2cc4d3]"
        >
          View all specialists
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Horizontal snap on mobile, airy 4-col grid on desktop */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-4">
        {doctors.map((doc, idx) => (
          <motion.article
            key={doc.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col md:w-auto md:max-w-none"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#eef9fb]">
              <Image
                src={doc.image}
                alt={`${doc.name} - ${doc.role} at Manha Medical Center Sharjah`}
                fill
                sizes="(max-width: 768px) 78vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f366e]/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            <div className="mt-4 flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-[#0f366e]">{doc.name}</h3>
                  <p className="text-sm font-medium text-[#2cc4d3]">{doc.role}</p>
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[#52687e]">
                {doc.experience} • {doc.specialty}
              </p>

              <div className="mt-4 flex items-center gap-3 pt-2">
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="text-xs font-semibold text-[#0f366e] underline-offset-4 hover:underline"
                >
                  Profile
                </Link>
                <span className="h-3 w-px bg-[#dde9ef]" />
                <a
                  href={`https://wa.me/971563599449?text=${encodeURIComponent(
                    doc.whatsappText ?? `Hello, I would like to book an appointment with ${doc.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f366e] transition hover:text-[#2cc4d3]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}