'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, Stethoscope } from 'lucide-react';
import { doctors } from '@/lib/doctors';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroDoctorsStrip() {
  const featured = doctors.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
      className="mt-8 w-full max-w-2xl rounded-2xl border border-[#dde9ef] bg-white/95 p-3.5 shadow-sm backdrop-blur-md sm:p-4"
    >
      {/* Header Row */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0f366e] uppercase">
          <Stethoscope className="h-3.5 w-3.5 text-[#008ca0]" aria-hidden="true" />
          <span>Meet Our Clinical Specialists</span>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#008ca0] transition-colors hover:text-[#0f366e]"
        >
          <span>View All</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Scrollable on mobile, clean wrap on tablet/desktop */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {featured.map((doc) => {
          const displayName = /^dr\.?\s+/i.test(doc.name) ? doc.name : `Dr. ${doc.name}`;
          const initial = displayName.replace(/^dr\.?\s+/i, '').charAt(0) || 'D';

          return (
            <Link
              key={doc.slug}
              href={`/doctors/${doc.slug}`}
              className="group flex shrink-0 items-center gap-2.5 rounded-full border border-[#dde9ef] bg-[#f7fafc] py-1.5 pr-3.5 pl-1.5 transition-all hover:border-[#2cc4d3] hover:bg-[#eef9fb]"
            >
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#2cc4d3]/40 bg-[#eef7fa]">
                {doc.image ? (
                  <Image
                    src={doc.image}
                    alt={displayName}
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-xs font-bold text-[#0f366e]">
                    {initial}
                  </span>
                )}
              </div>

              <div className="min-w-0 text-left">
                <p className="truncate text-xs font-semibold text-[#0f366e] group-hover:text-[#008ca0]">
                  {displayName}
                </p>
                <p className="truncate text-[10px] font-medium text-[#5d738a]">
                  {doc.specialty}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}