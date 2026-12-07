'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { getWhatsAppHref, siteConfig } from '@/lib/site';
import { breadcrumbSchema, serializeJsonLd } from '@/lib/schema';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();
    if (!cleanName || !cleanPhone || !cleanMessage) return;

    const text = `Hello ${siteConfig.name}, I would like to send a message.\n\n*Name:* ${cleanName}\n*Phone:* ${cleanPhone}\n*Email:* ${cleanEmail || 'Not provided'}\n*Message:* ${cleanMessage}`;
    const whatsappUrl = getWhatsAppHref(text);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const quickWhatsAppUrl = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to inquire about your services.`
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Breadcrumbs
        items={[
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]}
      />

      <section className="section-pad bg-radial-gradient relative">
        {/* Background decorative grid */}
        <div
          className="bg-grid-pattern/30 pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="container-wide relative z-10">
          {/* Header */}
          <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center text-center sm:mb-16">
            {/* Logo Integration */}
            <div className="relative mb-5 flex h-[50px] w-[180px] items-center justify-center rounded-2xl bg-white/95 px-4 py-2 shadow-xl backdrop-blur-md sm:mb-6 sm:h-[55px] sm:w-[200px]">
              <Image
                src="/Logo.png"
                alt={`${siteConfig.name} Logo`}
                fill
                priority
                sizes="(max-width: 640px) 180px, 200px"
                className="object-contain p-1.5"
              />
            </div>

            <span className="bg-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-primary sm:mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Commercial Muwailah, Sharjah</span>
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              Get in <span className="text-gradient">touch</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-xl">
              At {siteConfig.name} (formerly Wellcare Medical Center) in {siteConfig.address.area},{' '}
              {siteConfig.address.city}, we are here to assist you with appointments, insurance
              questions, and clinic inquiries.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Contact Information Cards */}
            <div className="min-w-0 space-y-3 sm:space-y-4">
              {/* Phone */}
              <a
                href={`tel:${siteConfig.phone}`}
                className="card-hover glass group flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-border/80 p-4 transition-transform active:scale-[0.99] sm:gap-5 sm:p-5"
              >
                <div className="bg-primary-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-foreground sm:text-lg">
                    Main Line
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {siteConfig.phoneDisplay}
                  </div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover glass group flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-border/80 p-4 transition-transform active:scale-[0.99] sm:gap-5 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-foreground sm:text-lg">
                    Mobile &amp; WhatsApp
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                    {siteConfig.whatsappDisplay}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.email}`}
                className="card-hover glass group flex min-h-[72px] items-center gap-3.5 rounded-2xl border border-border/80 p-4 transition-transform active:scale-[0.99] sm:gap-5 sm:p-5"
              >
                <div className="bg-primary-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary transition-transform group-hover:scale-105 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-foreground sm:text-lg">
                    Email
                  </div>
                  <div className="mt-0.5 break-all text-xs text-muted-foreground sm:text-sm">
                    {siteConfig.email}
                  </div>
                </div>
              </a>

              {/* Visit Us */}
              <div className="glass flex items-start gap-3.5 rounded-2xl border border-border/80 p-4 sm:items-center sm:gap-5 sm:p-5">
                <div className="bg-primary-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-foreground sm:text-lg">
                    Visit us
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground text-pretty sm:text-sm">
                    {siteConfig.address.street}, {siteConfig.address.city},{' '}
                    {siteConfig.address.country}
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="glass flex items-start gap-3.5 rounded-2xl border border-border/80 p-4 sm:gap-5 sm:p-5">
                <div className="bg-primary-soft mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 font-display text-base font-semibold text-foreground sm:text-lg">
                    Working hours
                  </div>
                  <div className="space-y-1">
                    {siteConfig.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 text-xs text-muted-foreground sm:text-sm"
                      >
                        <span className="font-medium text-foreground/80">{h.day}:</span>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="glass min-w-0 space-y-4 rounded-2xl border border-border/80 p-5 shadow-xl sm:space-y-5 sm:rounded-3xl sm:p-10 sm:shadow-2xl"
            >
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  Send us a message
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Fill out the form below and our care coordinators will get back to you promptly via
                  WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold text-foreground sm:mb-2 sm:text-sm"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/85 px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 sm:text-sm"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="phone2"
                  className="mb-1.5 block text-xs font-semibold text-foreground sm:mb-2 sm:text-sm"
                >
                  Phone
                </label>
                <input
                  id="phone2"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/85 px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 sm:text-sm"
                  placeholder="+971 50 123 4567"
                />
              </div>

              <div>
                <label
                  htmlFor="email2"
                  className="mb-1.5 block text-xs font-semibold text-foreground sm:mb-2 sm:text-sm"
                >
                  Email
                </label>
                <input
                  id="email2"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="focus-ring min-h-[48px] w-full rounded-xl border border-input bg-background/85 px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 sm:text-sm"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold text-foreground sm:mb-2 sm:text-sm"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="focus-ring w-full resize-none rounded-xl border border-input bg-background/85 px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 sm:text-sm"
                  placeholder="How can we help?"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.99]"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Message</span>
              </Button>
            </form>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Contact', url: '/contact' },
            ])
          ),
        }}
      />
    </div>
  );
}