'use client';

import { useState } from 'react';
import { MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';

const SERVICE_OPTIONS = [
  'General Consultation',
  'Dentistry & Orthodontics',
  'Diagnostic Laboratory',
  'Hijama Therapy',
] as const;

export function QuickBookCard() {
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [error, setError] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/[^\d+]/g, '').trim();
    const digitsOnly = cleaned.replace(/\D/g, '');

    if (digitsOnly.length < 8) {
      setError('Please enter a valid mobile number (e.g., +971 50 123 4567).');
      return;
    }

    setError('');
    setDispatched(true);

    const msg = `Hello ${siteConfig.name}, I would like to book an appointment for ${service}. My phone: ${phone.trim()}`;
    window.open(getWhatsAppHref(msg), '_blank', 'noopener,noreferrer');
    setTimeout(() => setDispatched(false), 4000);
  };

  return (
    <div className="rounded-3xl border border-[#dde9ef] bg-white p-5 text-[#0f2540] shadow-xs sm:p-6">
      <p className="text-[11px] font-bold tracking-widest text-[#008ca0] uppercase">
        Instant Desk Booking
      </p>
      <h2 className="font-display mt-1 text-xl font-bold text-[#0f366e]">Quick Appointment</h2>
      <p className="mt-1 text-xs text-[#4f667d] sm:text-sm">
        Open {siteConfig.days} ({siteConfig.time}). Enter your number to start on WhatsApp.
      </p>

      <form onSubmit={handleBook} noValidate className="mt-4 space-y-3">
        <select
          aria-label="Choose service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-base font-medium text-[#0f366e] transition focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none sm:text-sm"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'quick-book-phone-error' : undefined}
          placeholder="Your mobile number (e.g. +971 50...)"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (error) setError('');
          }}
          className="min-h-[48px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-base font-medium text-[#0f366e] placeholder:text-[#8ea1b5] transition focus:border-[#2cc4d3] focus:bg-white focus:ring-2 focus:ring-[#2cc4d3]/20 focus:outline-none sm:text-sm"
        />

        {error && (
          <p id="quick-book-phone-error" role="alert" className="text-xs font-medium text-[#b91c1c]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#17488e] active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </button>

        {dispatched && (
          <p
            role="status"
            className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0e8a5f]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp booking draft opened.</span>
          </p>
        )}
      </form>

      <a
        href={getPhoneHref(siteConfig.phone)}
        className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-4 py-2 text-xs font-semibold text-[#0f366e] transition hover:border-[#2cc4d3] hover:bg-[#eef9fb] sm:text-sm"
      >
        <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
        <span className="tabular-nums">Or Call {siteConfig.phoneDisplay}</span>
      </a>
    </div>
  );
}