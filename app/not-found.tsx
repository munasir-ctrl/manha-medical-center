import Link from 'next/link';
import { Award, Home, Search, Calendar, Phone, ArrowRight } from 'lucide-react';
import { getPhoneHref, siteConfig } from '@/lib/site';

export default function NotFound() {
  const phoneHref = getPhoneHref(siteConfig.phone);

  return (
    <section className="bg-royal-glow relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#f2f8ff] px-4 py-16 sm:py-24">
      <div className="royal-gold-frame relative z-10 mx-auto max-w-xl overflow-hidden rounded-[1.75rem] p-6 text-center shadow-2xl sm:rounded-[2.25rem] sm:p-11">
        <div
          className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
          aria-hidden="true"
        />

        <span className="royal-gold-pill mb-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#04244d] uppercase">
          <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
          Error 404
        </span>

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-4xl">
          Oops! <span className="text-gradient">Page not found</span>
        </h1>

        <p className="mt-3 mb-7 text-sm leading-relaxed text-pretty text-[#385b80] sm:text-base">
          The page you are looking for may have been moved, renamed, or no longer exists. Let us
          help guide you back to your health journey.
        </p>

        <div className="mb-7 flex flex-col justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
          <Link
            href="/"
            className="bg-brand-gradient inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 px-5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
          >
            <Home className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
            <span>Go Home</span>
          </Link>
          <Link
            href="/departments"
            className="royal-gold-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#04244d] transition hover:shadow-sm"
          >
            <Search className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
            <span>Browse Departments</span>
          </Link>
          <Link
            href="/book"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-5 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
          >
            <Calendar className="h-4 w-4 text-[#04244d]" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>

        <div className="border-t border-[#e7d8a6]/75 pt-5">
          <a
            href={phoneHref}
            className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold text-[#385b80] transition-colors hover:text-[#04244d] sm:text-sm"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#b88f1d]" aria-hidden="true" />
            <span>Need immediate assistance? Call</span>
            <span dir="ltr" className="font-bold text-[#04244d] underline underline-offset-4 tabular-nums">
              {siteConfig.phoneDisplay}
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#b88f1d] transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}