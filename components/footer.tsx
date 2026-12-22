'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Send,
  Calendar,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { healthPackages } from '@/lib/content';

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappUrl = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment. Please guide me through the available slots.`
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="mt-14 border-t border-[#0F2342]/10 bg-white text-[#0F2342] pb-24 sm:mt-20 md:pb-0">
      {/* Editorial Concierge CTA Banner */}
      <div className="bg-gradient-to-r from-[#0B192E] via-[#0F2342] to-[#173561] text-white">
        <div className="container-wide flex flex-col items-center justify-between gap-6 py-10 text-center sm:py-12 md:flex-row md:text-left">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#D4AF6A] uppercase">
              {siteConfig.address.area}, {siteConfig.address.city}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              Ready to experience calm, modern care?
            </h2>
            <p className="mt-1.5 text-sm text-slate-200/85 sm:text-base">
              Reserve your visit with {siteConfig.name} or speak with our front desk team.
            </p>
          </div>

          <div className="grid w-full max-w-sm grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0284C7]/25 transition-all hover:bg-[#0369A1] sm:w-auto"
            >
              <Calendar className="h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
              <span>Book Now</span>
            </a>

            <a
              href={phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 sm:w-auto"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
              <span>Call Clinic</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-wide grid grid-cols-2 gap-x-6 gap-y-10 bg-[#F8FAFC] py-12 sm:py-16 md:grid-cols-3 lg:grid-cols-6">
        {/* Brand & Contact Column */}
        <div className="col-span-2 lg:col-span-2">
          <Link
            href="/"
            className="relative inline-flex h-11 w-40 items-center"
            aria-label={`${siteConfig.name} home`}
          >
            <Image
              src="/logo.png"
              alt={`${siteConfig.name} Logo`}
              fill
              sizes="160px"
              className="object-contain object-left"
            />
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#475569]">
            {siteConfig.tagline} A modern multi-specialty clinic serving families in{' '}
            {siteConfig.address.city} and across the UAE.
          </p>

          <div className="mt-5 space-y-2.5 text-sm">
            <a
              href={phoneHref}
              className="flex min-h-[38px] items-center gap-2.5 font-medium text-[#0F2342] transition-colors hover:text-[#0284C7]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[38px] items-center gap-2.5 font-medium text-[#0F2342] transition-colors hover:text-[#0E8A5F]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#0E8A5F]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="flex min-h-[38px] items-center gap-2.5 break-all text-[#475569] transition-colors hover:text-[#0284C7]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>

            <p className="flex items-start gap-2.5 pt-0.5 text-[#475569]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <span>
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
              </span>
            </p>

            <div className="flex items-start gap-2.5 pt-0.5 text-[#475569]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <div className="space-y-0.5 text-xs sm:text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.day}>
                    <span className="font-semibold text-[#0F2342]">{h.day}:</span>{' '}
                    <span className="tabular-nums">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {[
              { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
              { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
              { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
              { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
              { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0F2342]/10 bg-white text-[#475569] shadow-2xs transition-colors hover:border-[#0F2342] hover:bg-[#0F2342] hover:text-white active:scale-95"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}

            <a
              href={siteConfig.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0F2342]/10 bg-white text-[#475569] shadow-2xs transition-colors hover:border-[#0F2342] hover:bg-[#0F2342] hover:text-white active:scale-95"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>

            <a
              href="https://www.doctify.com/en-ae/practice/manha-medical-center"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Doctify profile"
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#0F2342]/10 bg-white px-3.5 text-xs font-semibold text-[#0F2342] shadow-2xs transition-colors hover:border-[#0F2342] hover:bg-[#0F2342] hover:text-white active:scale-95"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              <span>Doctify</span>
            </a>
          </div>
        </div>

        {/* Departments */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-[#0F2342] uppercase">
            Departments
          </h3>
          <ul className="mt-4 space-y-1.5">
            {departments.slice(0, 6).map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/departments/${d.slug}`}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#475569] transition-colors hover:text-[#0284C7]"
                >
                  {d.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Doctors */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-[#0F2342] uppercase">
            Doctors
          </h3>
          <ul className="mt-4 space-y-1.5">
            {doctors.slice(0, 6).map((doc) => (
              <li key={doc.slug}>
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#475569] transition-colors hover:text-[#0284C7]"
                >
                  {doc.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Packages */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-[#0F2342] uppercase">
            Packages
          </h3>
          <ul className="mt-4 space-y-1.5">
            {healthPackages.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link
                  href="/health-packages"
                  className="inline-flex min-h-[36px] items-center text-sm text-[#475569] transition-colors hover:text-[#0284C7]"
                >
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/health-packages"
                className="inline-flex min-h-[36px] items-center text-sm font-semibold text-[#0284C7] hover:underline"
              >
                View All Packages →
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-xs font-bold tracking-wider text-[#0F2342] uppercase">
            Resources
          </h3>
          <ul className="mt-4 space-y-1.5">
            {[
              { title: 'Health Blog', href: '/blog' },
              { title: 'Insurance', href: '/insurance' },
              { title: 'FAQs', href: '/faqs' },
              { title: 'Careers', href: '/career' },
              { title: 'Privacy Policy', href: '/privacy-policy' },
              { title: 'Terms', href: '/terms' },
              { title: 'Cookie Policy', href: '/cookie-policy' },
              { title: 'Sitemap', href: '/sitemap.xml' },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#475569] transition-colors hover:text-[#0284C7]"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter Strip */}
      <div className="border-t border-[#0F2342]/10 bg-white">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-8 text-center md:flex-row md:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F2342]">
              Stay informed about your health
            </h3>
            <p className="mt-0.5 text-sm text-[#475569]">
              Seasonal wellness tips, checkup reminders, and clinic updates.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-4 py-2 text-base text-[#0F2342] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-[#0284C7]/20 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0F2342] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1B3866]"
            >
              <Send className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
              <span>Subscribe</span>
            </button>
          </form>
        </div>

        {subscribed && (
          <div className="container-wide pb-5">
            <p
              role="status"
              className="flex items-center justify-center gap-2 text-xs font-semibold text-[#0E8A5F] md:justify-end"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Thank you for subscribing to {siteConfig.name} updates.</span>
            </p>
          </div>
        )}
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#0F2342]/10 bg-[#F8FAFC] py-5">
        <div className="container-wide flex flex-col items-center justify-between gap-2 text-center text-xs text-[#64748B] sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.address.area}, {siteConfig.address.city}, {siteConfig.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}