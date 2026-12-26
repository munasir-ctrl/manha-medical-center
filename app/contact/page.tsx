'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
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
      <div className="min-h-screen bg-white pb-20 text-[#0f2540] antialiased md:pb-0">
        {/* Header */}
        <section className="border-b border-[#dde9ef] bg-gradient-to-b from-[#f3f8fb] to-white">
          <div className="container-wide py-12 sm:py-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#5d738a]"
            >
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
                {siteConfig.address.area}, {siteConfig.address.city}
              </p>
              <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0f366e] sm:text-5xl">
                Contact Our Clinic
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4f667d] sm:text-lg">
                Reach {siteConfig.name} for appointments, insurance verification, laboratory
                inquiries, and directions to our Sharjah location.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <main className="container-wide py-12 sm:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Direct Contact Cards */}
            <div className="space-y-4 lg:col-span-5">
              <a
                href={phoneHref}
                className="card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-[#dde9ef] bg-white p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0] transition-colors group-hover:bg-[#0f366e] group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#5d738a] uppercase">
                      Main Line
                    </p>
                    <p className="font-display mt-0.5 text-lg font-bold text-[#0f366e] tabular-nums">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8ea1b5] transition group-hover:text-[#008ca0]" />
              </a>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-[#dde9ef] bg-white p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9f8f0] text-[#0e8a5f] transition-colors group-hover:bg-[#0e8a5f] group-hover:text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#5d738a] uppercase">
                      Mobile &amp; WhatsApp
                    </p>
                    <p className="font-display mt-0.5 text-lg font-bold text-[#0f366e] tabular-nums">
                      {siteConfig.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8ea1b5] transition group-hover:text-[#0e8a5f]" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="card-hover group flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-[#dde9ef] bg-white p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eef9fb] text-[#008ca0] transition-colors group-hover:bg-[#0f366e] group-hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-[#5d738a] uppercase">
                      Email
                    </p>
                    <p className="font-display mt-0.5 truncate text-base font-bold text-[#0f366e]">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8ea1b5] transition group-hover:text-[#008ca0]" />
              </a>

              {/* Address & Hours */}
              <div className="rounded-2xl border border-[#dde9ef] bg-[#f7fafc] p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-bold text-[#0f366e]">Visit Us</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#4f667d]">
                      {siteConfig.address.street}, {siteConfig.address.city},{' '}
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#dde9ef] pt-5">
                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#008ca0]" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-display text-base font-bold text-[#0f366e]">
                        Working Hours
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {siteConfig.hours.map((h) => (
                          <div
                            key={h.day}
                            className="flex flex-wrap justify-between gap-2 text-xs text-[#4f667d] sm:text-sm"
                          >
                            <span className="font-medium text-[#0f366e]">{h.day}</span>
                            <span className="tabular-nums">{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#dde9ef] bg-white p-6 shadow-sm sm:p-9 lg:col-span-7"
            >
              <div className="mb-6 flex items-start justify-between gap-3 border-b border-[#eaf1f6] pb-4">
                <div>
                  <p className="text-[11px] font-bold tracking-widest text-[#008ca0] uppercase">
                    Direct Message
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#0f366e]">
                    Send Us a Message
                  </h2>
                </div>
                <ShieldCheck className="h-6 w-6 shrink-0 text-[#008ca0]" aria-hidden="true" />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-[#4f667d] uppercase"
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
                      className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-[#4f667d] uppercase"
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
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 123 4567"
                      className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-[#4f667d] uppercase"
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
                    className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-[#4f667d] uppercase"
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
                    className="w-full resize-none rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 py-3 text-sm font-medium text-[#0f366e] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-6 text-sm font-semibold text-white transition hover:bg-[#17488e] active:scale-[0.99]"
                >
                  <Send className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                  <span>Send Message on WhatsApp</span>
                </button>

                {sentNote && (
                  <p role="status" className="text-center text-xs font-semibold text-[#008ca0]">
                    {sentNote}
                  </p>
                )}
              </div>
            </motion.form>
          </div>
        </main>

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