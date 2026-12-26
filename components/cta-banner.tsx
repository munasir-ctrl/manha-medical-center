import Link from 'next/link';
import { Calendar, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';

export function CtaBanner({
  title = 'Ready to schedule your visit?',
  subtitle = `Book your appointment with ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city}.`,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

  return (
    <section
      className={`border-t border-[#dde9ef] bg-[#0f366e] py-14 text-white sm:py-16 ${className}`}
      aria-label="Book an appointment"
    >
      <div className="container-wide flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-[#7ae3ed] uppercase">
            {siteConfig.address.area}, {siteConfig.address.city} • {siteConfig.time}
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200 text-pretty sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center lg:justify-end">
          <Link
            href="/book"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0f366e] transition hover:bg-[#eef9fb] active:scale-[0.99] sm:w-auto"
          >
            <Calendar className="h-4 w-4 shrink-0 text-[#008ca0]" aria-hidden="true" />
            <span>Book Appointment</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#2cc4d3] px-5 text-sm font-semibold text-[#07162b] transition hover:bg-[#5cdce8] active:scale-[0.99] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={phoneHref}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15 active:scale-[0.99] sm:w-auto"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#2cc4d3]" aria-hidden="true" />
            <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}