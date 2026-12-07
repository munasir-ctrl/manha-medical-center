'use client';

import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';

export function QuickBookCard() {
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('General Consultation');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    const msg = `Hello ${siteConfig.name}, I need an appointment for ${service}. My phone: ${phone.trim()}`;
    window.open(getWhatsAppHref(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-3xl border border-[#13294B]/10 bg-white p-5 text-[#13294B] shadow-sm sm:p-6">
      <h2 className="font-display text-xl font-bold">Quick Appointment</h2>
      <p className="mt-1 text-xs text-[#475D7C] sm:text-sm">
        Open {siteConfig.days} ({siteConfig.time}). Enter your number to book via WhatsApp.
      </p>

      <form onSubmit={handleBook} className="mt-4 space-y-3">
        <select
          aria-label="Choose service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="min-h-[48px] w-full rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] px-3.5 text-base font-medium text-[#13294B] focus:border-[#0088A8] focus:bg-white focus:outline-none sm:text-sm"
        >
          <option value="General Consultation">General Consultation</option>
          <option value="Dentistry & Orthodontics">Dentistry &amp; Orthodontics</option>
          <option value="Diagnostic Laboratory">Diagnostic Laboratory</option>
          <option value="Hijama Therapy">Hijama Therapy</option>
        </select>

        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          placeholder="Your mobile number (e.g. +971 50...)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="min-h-[48px] w-full rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] px-3.5 text-base font-medium text-[#13294B] placeholder:text-[#475D7C]/50 focus:border-[#0088A8] focus:bg-white focus:outline-none sm:text-sm"
        />

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#13294B] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D3B6B] active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4 text-[#5CE1E6]" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </button>
      </form>

      <a
        href={getPhoneHref(siteConfig.phone)}
        className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#13294B]/15 px-4 py-2 text-xs font-semibold text-[#13294B] transition-colors hover:bg-[#F6F9FC] sm:text-sm"
      >
        <Phone className="h-4 w-4 text-[#0088A8]" aria-hidden="true" />
        <span className="tabular-nums">Or Call {siteConfig.phoneDisplay}</span>
      </a>
    </div>
  );
}