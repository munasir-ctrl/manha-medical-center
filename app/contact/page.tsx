'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Award,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [sentNote, setSentNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();
    if (!cleanName || !cleanPhone || !cleanMessage) return;

    const text =
      `Hello ${siteConfig.name}, I would like to send a message:\n\n` +
      `• Name: ${cleanName}\n` +
      `• Phone: ${cleanPhone}\n` +
      (cleanEmail ? `• Email: ${cleanEmail}\n` : '') +
      `• Message: ${cleanMessage}`;

    window.open(getWhatsAppHref(text), '_blank', 'noopener,noreferrer');
    setSentNote('Opening WhatsApp with your message...');
    setTimeout(() => setSentNote(''), 4500);
  };

  const phoneHref = getPhoneHref(siteConfig.phone);
  const quickWhatsAppUrl = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to inquire about your services.`
  );

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2.25rem] sm:p-9">
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
                aria-hidden="true"
              />

              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#385b80]"
              >
                {crumbs.map((c, idx) => (
                  <span key={c.url} className="inline-flex items-center gap-2">
                    {idx > 0 && <span>/</span>}
                    {idx === crumbs.length - 1 ? (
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
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.address.area}, {siteConfig.address.city}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="max-w-3xl"
              >
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Contact <span className="text-gradient">Our Clinic</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  Reach {siteConfig.name} for appointments, insurance verification, laboratory
                  inquiries, and directions to our Sharjah location.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Content */}
        <main className="container-wide py-10 sm:py-16">
          <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Direct Contact Cards */}
            <div className="space-y-3.5 lg:col-span-5">
              <a
                href={phoneHref}
                className="royal-gold-pill card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl bg-white p-5 sm:rounded-3xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7] transition-colors group-hover:bg-[#04244d] group-hover:text-[#f5e29c]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#385b80] uppercase">
                      Main Line
                    </p>
                    <p className="font-display mt-0.5 text-lg font-extrabold text-[#04244d] tabular-nums">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#b88f1d] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-gold-pill card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl bg-white p-5 sm:rounded-3xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#b9e6cf] bg-[#e9f8f0] text-[#0e8a5f] transition-colors group-hover:bg-[#0e8a5f] group-hover:text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#385b80] uppercase">
                      Mobile &amp; WhatsApp
                    </p>
                    <p className="font-display mt-0.5 text-lg font-extrabold text-[#04244d] tabular-nums">
                      {siteConfig.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#0e8a5f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="royal-gold-pill card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl bg-white p-5 sm:rounded-3xl"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7] transition-colors group-hover:bg-[#04244d] group-hover:text-[#f5e29c]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-[#385b80] uppercase">
                      Email
                    </p>
                    <p className="font-display mt-0.5 truncate text-base font-extrabold text-[#04244d]">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b88f1d] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Address & Hours */}
              <div className="royal-gold-frame rounded-2xl p-5 sm:rounded-3xl sm:p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-extrabold text-[#04244d]">Visit Us</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#385b80]">
                      {siteConfig.address.street}, {siteConfig.address.city},{' '}
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#e7d8a6]/75 pt-5">
                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#b88f1d]" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-display text-base font-extrabold text-[#04244d]">
                        Working Hours
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {siteConfig.hours.map((h) => (
                          <div
                            key={h.day}
                            className="flex flex-wrap justify-between gap-2 text-xs text-[#385b80] sm:text-sm"
                          >
                            <span className="font-bold text-[#04244d]">{h.day}</span>
                            <span className="font-semibold tabular-nums">{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Royal Gold-Dark Message Form */}
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              onSubmit={handleSubmit}
              className="royal-gold-dark rounded-[1.75rem] p-5 text-white shadow-2xl sm:rounded-[2rem] sm:p-9 lg:col-span-7"
            >
              <div className="mb-6 flex items-start justify-between gap-3 border-b border-white/15 pb-4">
                <div>
                  <p className="text-[10px] font-extrabold tracking-widest text-[#f5e29c] uppercase sm:text-[11px]">
                    Direct Message
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-extrabold text-white">
                    Send Us a Message
                  </h2>
                </div>
                <ShieldCheck className="h-6 w-6 shrink-0 text-[#f5e29c]" aria-hidden="true" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
                    >
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 123 4567"
                      className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can our team assist you?"
                    className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-lg transition hover:brightness-105 active:scale-[0.99]"
                >
                  <Send className="h-4 w-4 text-[#04244d]" aria-hidden="true" />
                  <span>Send Message on WhatsApp</span>
                </button>

                {sentNote && (
                  <p role="status" className="text-center text-xs font-bold text-[#f5e29c]">
                    {sentNote}
                  </p>
                )}
              </div>
            </motion.form>
          </div>
        </main>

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
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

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