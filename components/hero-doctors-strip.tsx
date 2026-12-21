'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import { doctors } from '@/lib/doctors';

export function HeroDoctorsStrip() {
  const featured = doctors.slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="mt-8 w-full max-w-2xl rounded-2xl border border-[#0F2342]/10 bg-white/85 p-3.5 shadow-lg shadow-[#0F2342]/[0.04] backdrop-blur-md sm:p-4"
    >
      {/* Welcoming Label */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0F2342] uppercase">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
          <span>Welcoming You With Our Specialists</span>
        </div>
        <Link
          href="/doctors"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0284C7] transition-colors hover:text-[#0369A1]"
        >
          <span>View All</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Scrollable on mobile, clean wrap on tablet/desktop */}
      <div className="flex gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {featured.map((doc) => (
          <Link
            key={doc.slug}
            href={`/doctors/${doc.slug}`}
            className="group flex shrink-0 items-center gap-2.5 rounded-full border border-[#0F2342]/10 bg-[#F8FAFC] py-1.5 pr-3.5 pl-1.5 transition-all hover:border-[#0284C7]/40 hover:bg-[#F0F9FF] hover:shadow-xs"
          >
            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white bg-[#E2E8F0] shadow-xs">
              {doc.image ? (
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-xs font-bold text-[#0F2342]">
                  {doc.name.replace('Dr. ', '').charAt(0)}
                </span>
              )}
            </div>

            <div className="min-w-0 text-left">
              <p className="truncate text-xs font-semibold text-[#0F2342] group-hover:text-[#0284C7]">
                {doc.name}
              </p>
              <p className="truncate text-[10px] text-[#64748B]">
                {doc.specialty}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}