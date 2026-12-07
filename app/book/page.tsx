'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';

const SERVICES = [
  'General Consultation',
  'General & Cosmetic Dentistry',
  'Orthodontics & Braces',
  'Diagnostic Laboratory',
  'Hijama Therapy',
  'Preventive Health Checkup',
];

const DAY_OPTIONS = ['Today', 'Tomorrow', 'This Week'];

const TIME_WINDOWS = [
  'Morning (09:00 – 12:00)',
  'Afternoon (12:00 – 17:00)',
  'Evening (17:00 – 22:30)',
];

export default function BookAppointmentPage() {
  const [service, setService] = useState(SERVICES[0]);
  const [dayOption, setDayOption] = useState(DAY_OPTIONS[0]);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[2]);
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [visitType, setVisitType] = useState<'Self-Pay / Cash' | 'Insurance'>('Self-Pay / Cash');
  const [submitted, setSubmitted] = useState(false);

  const phoneHref = getPhoneHref(siteConfig.phone);

  const buildWhatsAppLink = () => {
    const message =
      `Hello ${siteConfig.name}, I would like to book an appointment:\n` +
      `• Service: ${service}\n` +
      `• Preferred Day: ${dayOption}\n` +
      `• Time Slot: ${timeWindow}\n` +
      `• Coverage: ${visitType}` +
      (patientName.trim() ? `\n• Name: ${patientName.trim()}` : '') +
      (phoneNumber.trim() ? `\n• Phone: ${phoneNumber.trim()}` : '');

    return getWhatsAppHref(message);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;

    const url = buildWhatsAppLink();
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#13294B] antialiased">
      {/* Top Bar */}
      <div className="border-b border-[#13294B]/10 bg-white">
        <div className="container-wide flex h-14 items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#13294B] transition-colors hover:text-[#0088A8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <span className="text-xs font-medium tabular-nums text-[#475D7C]">
            {siteConfig.days} • {siteConfig.time}
          </span>
        </div>
      </div>

      <section className="py-8 sm:py-14">
        <div className="container-wide max-w-4xl">
          {/* Heading */}
          <div className="mb-8 text-center sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0088A8]">
              {siteConfig.name} • {siteConfig.address.area}, {siteConfig.address.city}
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#13294B] sm:text-4xl">
              Book an appointment in seconds
            </h1>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#475D7C] sm:text-base">
              Choose what you need and when you prefer to visit. Send your request straight to
              WhatsApp or call our front desk directly.
            </p>
          </div>

          {/* Instant Direct Channels */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[56px] items-center justify-center gap-3 rounded-2xl bg-[#0E8A5F] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0B734F] active:scale-[0.99]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Instant WhatsApp Booking</span>
            </a>

            <a
              href={phoneHref}
              className="flex min-h-[56px] items-center justify-center gap-3 rounded-2xl border border-[#13294B]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#13294B] shadow-xs transition-all hover:border-[#0088A8] hover:bg-[#F6F9FC] active:scale-[0.99]"
            >
              <Phone className="h-5 w-5 shrink-0 text-[#0088A8]" aria-hidden="true" />
              <span className="tabular-nums">Call Reception: {siteConfig.phoneDisplay}</span>
            </a>
          </div>

          {/* Simple Booking Form Card */}
          <div className="rounded-3xl border border-[#13294B]/10 bg-white p-6 shadow-sm sm:p-8">
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              {/* Step 1: Service */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#475D7C]">
                  1. Select Department or Service
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((item) => {
                    const active = service === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setService(item)}
                        className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium transition-all ${
                          active
                            ? 'border-[#13294B] bg-[#13294B] text-white shadow-xs'
                            : 'border-[#13294B]/15 bg-[#F6F9FC] text-[#13294B] hover:border-[#0088A8]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Day & Time */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#475D7C]">
                    <Calendar className="h-3.5 w-3.5 text-[#0088A8]" aria-hidden="true" />
                    <span>2. Preferred Day</span>
                  </label>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {DAY_OPTIONS.map((day) => {
                      const active = dayOption === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setDayOption(day)}
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? 'border-[#0088A8] bg-[#0088A8] text-white'
                              : 'border-[#13294B]/15 bg-[#F6F9FC] text-[#13294B] hover:border-[#0088A8]'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bookingTimeWindow"
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#475D7C]"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#0088A8]" aria-hidden="true" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    id="bookingTimeWindow"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="mt-2.5 min-h-[48px] w-full rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] px-4 text-base font-medium text-[#13294B] focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 3: Patient Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bookingPhone"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475D7C]"
                  >
                    3. Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="bookingPhone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="+971 50 123 4567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] px-4 text-base font-medium text-[#13294B] placeholder:text-[#475D7C]/50 focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bookingName"
                    className="block text-xs font-bold uppercase tracking-wider text-[#475D7C]"
                  >
                    Patient Name
                  </label>
                  <input
                    id="bookingName"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] px-4 text-base font-medium text-[#13294B] placeholder:text-[#475D7C]/50 focus:border-[#0088A8] focus:bg-white focus:ring-2 focus:ring-[#0088A8]/20 focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              {/* Payment / Coverage Toggle */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#475D7C]">
                  Payment Type
                </span>
                <div className="mt-2 inline-flex rounded-xl border border-[#13294B]/15 bg-[#F6F9FC] p-1">
                  {(['Self-Pay / Cash', 'Insurance'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setVisitType(option)}
                      className={`min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-all sm:text-sm ${
                        visitType === option
                          ? 'bg-white text-[#13294B] shadow-xs'
                          : 'text-[#475D7C] hover:text-[#13294B]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                className="min-h-[52px] w-full rounded-2xl bg-[#13294B] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D3B6B] active:scale-[0.99]"
              >
                Send Booking Request on WhatsApp
              </Button>

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#0E8A5F]/20 bg-[#0E8A5F]/10 p-4 text-sm font-medium text-[#0E8A5F]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    WhatsApp opened with your booking details. If you prefer a call, dial{' '}
                    <a href={phoneHref} className="underline font-semibold">
                      {siteConfig.phoneDisplay}
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Reassurance Footer */}
          <div className="mt-6 grid grid-cols-1 gap-3 text-xs text-[#475D7C] sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#13294B]/10 bg-white px-4 py-3.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#0088A8]" aria-hidden="true" />
              <span>
                {siteConfig.address.street}, {siteConfig.address.city}
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[#13294B]/10 bg-white px-4 py-3.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0088A8]" aria-hidden="true" />
              <span>
                Bring Emirates ID &amp; insurance card (if insured) for fast check-in.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}