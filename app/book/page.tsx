'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { siteConfig, getPhoneHref, getWhatsAppHref } from '@/lib/site';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { useLanguage } from '@/context/LanguageContext';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TIME_SLOTS = [
  { id: 'morning', en: 'Morning · 09:00–13:00', ar: 'صباحاً · 09:00–13:00' },
  { id: 'afternoon', en: 'Afternoon · 13:00–17:00', ar: 'ظهراً · 13:00–17:00' },
  { id: 'evening', en: 'Evening · 17:00–22:00', ar: 'مساءً · 17:00–22:00' },
] as const;

const INSURANCE_NETWORKS = [
  'Nextcare',
  'NAS',
  'Neuron',
  'Ecare',
  'Riayati',
  'SAICO',
  'Inayah',
  'NGI',
  'Lifeline',
  'FMC',
];

function normalizeSlug(raw: string): string {
  return decodeURIComponent(raw || '')
    .toLowerCase()
    .trim()
    .replace(/^dr\.?\s*/i, '')
    .replace(/^dr-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function BookPage() {
  const { isRTL, t } = useLanguage();

  const [departmentSlug, setDepartmentSlug] = useState(
    departments[0]?.slug ?? 'general-medicine'
  );
  const [doctorSlug, setDoctorSlug] = useState('');
  const [slotId, setSlotId] = useState<(typeof TIME_SLOTS)[number]['id']>('evening');
  const [paymentMode, setPaymentMode] = useState<'insurance' | 'cash'>('insurance');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const deptParam = params.get('dept');
      const docParam = params.get('doctor');

      if (deptParam && departments.some((d) => d.slug === deptParam)) {
        setDepartmentSlug(deptParam);
      }
      if (docParam) {
        const cleanDoc = normalizeSlug(docParam);
        const match = doctors.find(
          (doc) =>
            doc.slug === docParam ||
            normalizeSlug(doc.slug || '') === cleanDoc ||
            normalizeSlug(doc.name || '') === cleanDoc
        );
        if (match) {
          setDoctorSlug(match.slug);
          if (match.departmentSlug) setDepartmentSlug(match.departmentSlug);
        }
      }
    } catch {
      // Ignore invalid query strings
    }
  }, []);

  const selectedDept = useMemo(
    () => departments.find((d) => d.slug === departmentSlug),
    [departmentSlug]
  );

  const visibleDoctors = useMemo(() => {
    const byDept = doctors.filter((doc) => doc.departmentSlug === departmentSlug);
    return byDept.length > 0 ? byDept : doctors;
  }, [departmentSlug]);

  const selectedDoctor = useMemo(
    () => doctors.find((doc) => doc.slug === doctorSlug),
    [doctorSlug]
  );

  const phoneHref = getPhoneHref(siteConfig.phone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setError(t('invalidPhoneError'));
      return;
    }

    const docLabel = selectedDoctor?.name ?? 'Any Available Specialist';
    const slotLabel = TIME_SLOTS.find((s) => s.id === slotId)?.en ?? 'Evening';
    const message = [
      `Hello ${siteConfig.name}, I want to book an appointment.`,
      `Department: ${selectedDept?.name ?? departmentSlug}`,
      `Doctor: ${docLabel}`,
      `Time: ${slotLabel}`,
      `Payment: ${paymentMode === 'insurance' ? 'Direct Insurance' : 'Self-Pay / Cash'}`,
      fullName.trim() ? `Name: ${fullName.trim()}` : '',
      `Phone: ${phone.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setError('');
    setSent(true);
    window.open(getWhatsAppHref(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#f4f9fb] text-[#0f2540]">
      {/* Tight, High-Impact Hero + Booking Workspace */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f366e] via-[#0f366e] to-[#154c96] py-8 text-white lg:py-11">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#2cc4d3]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-wide relative grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Left Pitch & Live Proof */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="space-y-4 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#7ae3ed]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('commercialMuwailah')}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {t('bookAppointment')}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {isRTL
                ? 'حجز فوري مع أطباء مرخصين، موافقات تأمينية مباشرة، وتأكيد سريع من مكتب الاستقبال في مويلح التجارية.'
                : 'Same-day priority booking with licensed specialists, direct UAE insurance billing, and instant desk confirmation.'}
            </p>

            {/* Compact Trust Strip */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <div className="font-display text-lg font-bold text-[#7ae3ed] sm:text-xl">10+</div>
                <div className="text-[11px] text-slate-200">
                  {isRTL ? 'شبكات تأمين' : 'Insurance'}
                </div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <div className="font-display text-lg font-bold text-white sm:text-xl">EN / AR</div>
                <div className="text-[11px] text-slate-200">
                  {isRTL ? 'رعاية ثنائية اللغة' : 'Bilingual Desk'}
                </div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <div className="font-display text-lg font-bold text-[#7ae3ed] sm:text-xl">Fast</div>
                <div className="text-[11px] text-slate-200">
                  {isRTL ? 'تأكيد واتساب' : 'WhatsApp Slot'}
                </div>
              </div>
            </div>

            {/* Direct Desk Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-[#0f366e] transition hover:bg-[#eef9fb] sm:text-sm"
              >
                <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
              <a
                href={getWhatsAppHref(
                  `Hello ${siteConfig.name}, I would like to book an appointment.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0e8a5f] px-4 text-xs font-semibold text-white transition hover:bg-[#0b734f] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t('whatsapp')}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/15 pt-3 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
                {siteConfig.days} · {siteConfig.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
                {isRTL ? 'موافقات تأمينية مباشرة' : 'Direct Billing Desk'}
              </span>
            </div>
          </motion.div>

          {/* Right Zero-Friction Booking Card */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
            className="space-y-3.5 rounded-3xl border border-[#dde9ef] bg-white p-5 text-[#0f2540] shadow-2xl sm:p-7 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-[#eef4f8] pb-3">
              <div>
                <p className="inline-flex items-center gap-1 text-[11px] font-bold tracking-widest text-[#008ca0] uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('instantDeskBooking')}
                </p>
                <h2 className="font-display text-lg font-bold text-[#0f366e]">
                  {isRTL ? 'تفاصيل الموعد' : 'Reserve Your Slot'}
                </h2>
              </div>
              <span className="rounded-full bg-[#eef9fb] px-3 py-1 text-[11px] font-semibold text-[#0f366e]">
                {selectedDept?.shortName || selectedDept?.name || 'Clinic'}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lp-dept"
                  className="mb-1 block text-xs font-semibold text-[#0f366e]"
                >
                  {t('departments')}
                </label>
                <select
                  id="lp-dept"
                  value={departmentSlug}
                  onChange={(e) => {
                    setDepartmentSlug(e.target.value);
                    setDoctorSlug('');
                  }}
                  className="min-h-[46px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                >
                  {departments.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.shortName || d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="lp-doctor"
                  className="mb-1 block text-xs font-semibold text-[#0f366e]"
                >
                  {t('doctors')}
                </label>
                <select
                  id="lp-doctor"
                  value={doctorSlug}
                  onChange={(e) => setDoctorSlug(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-sm font-medium text-[#0f366e] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
                >
                  <option value="">
                    {isRTL ? 'أي أخصائي متاح' : 'Any Available Doctor'}
                  </option>
                  {visibleDoctors.map((doc) => (
                    <option key={doc.slug} value={doc.slug}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = slot.id === slotId;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSlotId(slot.id)}
                    className={`min-h-[42px] rounded-xl border px-2 text-[11px] font-semibold transition sm:text-xs ${
                      active
                        ? 'border-[#0f366e] bg-[#0f366e] text-white'
                        : 'border-[#dde9ef] bg-[#f7fafc] text-[#4f667d] hover:border-[#2cc4d3]'
                    }`}
                  >
                    {isRTL ? slot.ar : slot.en}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t('fullName')}
                aria-label={t('fullName')}
                className="min-h-[46px] rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-sm text-[#0f2540] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t('mobilePlaceholder')}
                aria-label="Mobile number"
                className="min-h-[46px] rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3.5 text-sm text-[#0f2540] placeholder:text-[#8ea1b5] focus:border-[#2cc4d3] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={paymentMode === 'insurance'}
                onClick={() => setPaymentMode('insurance')}
                className={`min-h-[40px] rounded-xl border text-xs font-semibold transition ${
                  paymentMode === 'insurance'
                    ? 'border-[#2cc4d3] bg-[#eef9fb] text-[#0f366e]'
                    : 'border-[#dde9ef] bg-white text-[#5d738a]'
                }`}
              >
                {isRTL ? 'تأمين مباشر' : 'Direct Insurance'}
              </button>
              <button
                type="button"
                aria-pressed={paymentMode === 'cash'}
                onClick={() => setPaymentMode('cash')}
                className={`min-h-[40px] rounded-xl border text-xs font-semibold transition ${
                  paymentMode === 'cash'
                    ? 'border-[#2cc4d3] bg-[#eef9fb] text-[#0f366e]'
                    : 'border-[#dde9ef] bg-white text-[#5d738a]'
                }`}
              >
                {isRTL ? 'دفع نقدي / باقة' : 'Self-Pay / Package'}
              </button>
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-[#c62828]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#17488e] active:scale-[0.99]"
            >
              <Calendar className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
              <span>{t('confirmBooking')}</span>
            </button>

            <div className="flex items-center justify-between text-[11px] text-[#5d738a]">
              <span className="inline-flex items-center gap-1">
                <Stethoscope className="h-3.5 w-3.5 text-[#008ca0]" aria-hidden="true" />
                {selectedDoctor?.name ?? (isRTL ? 'أي أخصائي متاح' : 'Any specialist')}
              </span>
              <span>{paymentMode === 'insurance' ? 'UAE Direct Billing' : 'Cash / Clinic Offers'}</span>
            </div>

            {sent && (
              <p
                role="status"
                className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0e8a5f]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{t('whatsappDraftOpened')}</span>
              </p>
            )}
          </motion.form>
        </div>
      </section>

      {/* Compact Insurance & Location Bar */}
      <section className="border-t border-[#dde9ef] bg-white py-5">
        <div className="container-wide flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-bold tracking-wider text-[#0f366e] uppercase">
              {isRTL ? 'التأمين:' : 'Insurance:'}
            </span>
            {INSURANCE_NETWORKS.map((name) => (
              <span
                key={name}
                className="rounded-full border border-[#dde9ef] bg-[#f7fafc] px-2.5 py-0.5 text-[11px] font-semibold text-[#4f667d]"
              >
                {name}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs font-semibold">
            <Link href="/doctors" className="text-[#4f667d] hover:text-[#0f366e]">
              {t('doctors')}
            </Link>
            <Link href="/insurance" className="text-[#0f366e] hover:text-[#008ca0] hover:underline">
              {t('insurance')} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}