'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Award,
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
      const deptParam = params.get('dept') || params.get('department');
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
  const directWhatsApp = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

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
    <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
      {/* Royal Gold-Trimmed Booking Workspace */}
      <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70 py-8 lg:py-12">
        <div className="container-wide relative z-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-9">
          {/* Left Pitch & Live Proof */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="royal-gold-frame relative space-y-4 overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2.25rem] sm:p-8 lg:col-span-6"
          >
            <div
              className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/75 pb-3.5">
              <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold text-[#04244d]">
                <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                <span>{t('commercialMuwailah')}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#385b80] tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                {siteConfig.time}
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-balance text-[#04244d] sm:text-5xl">
              {t('bookAppointment')}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#385b80] sm:text-base">
              {isRTL
                ? 'حجز فوري مع أطباء مرخصين، موافقات تأمينية مباشرة، وتأكيد سريع من مكتب الاستقبال في مويلح التجارية.'
                : 'Same-day priority booking with licensed medical professionals, direct UAE insurance billing, and instant desk confirmation.'}
            </p>

            {/* Compact Trust Strip */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="royal-gold-pill rounded-xl bg-white px-3 py-2.5 text-center sm:rounded-2xl sm:text-start">
                <div className="font-display text-gradient text-lg font-extrabold sm:text-xl">10+</div>
                <div className="text-[10px] font-semibold text-[#385b80] sm:text-[11px]">
                  {isRTL ? 'شبكات تأمين' : 'Insurance'}
                </div>
              </div>
              <div className="royal-gold-pill rounded-xl bg-white px-3 py-2.5 text-center sm:rounded-2xl sm:text-start">
                <div className="font-display text-gradient text-lg font-extrabold sm:text-xl">
                  EN / AR
                </div>
                <div className="text-[10px] font-semibold text-[#385b80] sm:text-[11px]">
                  {isRTL ? 'رعاية ثنائية اللغة' : 'Bilingual Desk'}
                </div>
              </div>
              <div className="royal-gold-pill rounded-xl bg-white px-3 py-2.5 text-center sm:rounded-2xl sm:text-start">
                <div className="font-display text-gradient text-lg font-extrabold sm:text-xl">
                  Fast
                </div>
                <div className="text-[10px] font-semibold text-[#385b80] sm:text-[11px]">
                  {isRTL ? 'تأكيد واتساب' : 'WhatsApp Slot'}
                </div>
              </div>
            </div>

            {/* Direct Desk Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={phoneHref}
                className="royal-gold-pill inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-[#04244d] transition hover:shadow-sm sm:text-sm"
              >
                <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-gradient inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#f3d98b]/50 px-4 text-xs font-bold text-white transition hover:brightness-110 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>{t('whatsapp')}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[#e7d8a6]/75 pt-3 text-xs font-semibold text-[#385b80]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <MapPin className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                {siteConfig.address.street}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                {isRTL ? 'موافقات تأمينية مباشرة' : 'Direct Billing Desk'}
              </span>
            </div>
          </motion.div>

          {/* Right Zero-Friction Royal Dark Booking Card */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
            className="royal-gold-dark relative space-y-3.5 overflow-hidden rounded-[1.75rem] p-5 text-white shadow-2xl sm:rounded-[2rem] sm:p-7 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <p className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-widest text-[#f5e29c] uppercase sm:text-[11px]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('instantDeskBooking')}
                </p>
                <h2 className="font-display mt-0.5 text-lg font-extrabold text-white">
                  {isRTL ? 'تفاصيل الموعد' : 'Reserve Your Slot'}
                </h2>
              </div>
              <span className="rounded-full border border-[#f5e29c]/45 bg-[#041d3f]/90 px-3 py-1 text-[11px] font-bold text-[#f5e29c]">
                {selectedDept?.shortName || selectedDept?.name || 'Clinic'}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lp-dept"
                  className="mb-1 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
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
                  className="min-h-[46px] w-full rounded-xl border border-[#f5e29c]/35 bg-[#041d3f]/90 px-3.5 text-base font-semibold text-white focus:border-[#f5e29c] focus:outline-none sm:text-sm"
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
                  className="mb-1 block text-[11px] font-bold tracking-wider text-sky-100 uppercase"
                >
                  {t('doctors')}
                </label>
                <select
                  id="lp-doctor"
                  value={doctorSlug}
                  onChange={(e) => setDoctorSlug(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl border border-[#f5e29c]/35 bg-[#041d3f]/90 px-3.5 text-base font-semibold text-white focus:border-[#f5e29c] focus:outline-none sm:text-sm"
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
                    className={`min-h-[42px] rounded-xl border px-2 text-[11px] font-bold transition sm:text-xs ${
                      active
                        ? 'border-[#f5e29c] bg-gradient-to-r from-[#f5e29c] to-[#d4af37] text-[#04244d]'
                        : 'border-white/20 bg-white/10 text-sky-100 hover:border-[#f5e29c]/50'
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
                className="min-h-[46px] rounded-xl border border-white/20 bg-white/10 px-3.5 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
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
                className="min-h-[46px] rounded-xl border border-white/20 bg-white/10 px-3.5 text-base font-semibold text-white placeholder:text-sky-200/75 focus:border-[#f5e29c] focus:bg-white/15 focus:outline-none sm:text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={paymentMode === 'insurance'}
                onClick={() => setPaymentMode('insurance')}
                className={`min-h-[42px] rounded-xl border text-xs font-bold transition ${
                  paymentMode === 'insurance'
                    ? 'border-[#f5e29c] bg-[#041d3f]/90 text-[#f5e29c]'
                    : 'border-white/15 bg-white/5 text-sky-100/80'
                }`}
              >
                {isRTL ? 'تأمين مباشر' : 'Direct Insurance'}
              </button>
              <button
                type="button"
                aria-pressed={paymentMode === 'cash'}
                onClick={() => setPaymentMode('cash')}
                className={`min-h-[42px] rounded-xl border text-xs font-bold transition ${
                  paymentMode === 'cash'
                    ? 'border-[#f5e29c] bg-[#041d3f]/90 text-[#f5e29c]'
                    : 'border-white/15 bg-white/5 text-sky-100/80'
                }`}
              >
                {isRTL ? 'دفع نقدي / باقة' : 'Self-Pay / Package'}
              </button>
            </div>

            {error && (
              <p role="alert" className="text-xs font-bold text-[#ff9e9e]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-6 text-sm font-extrabold text-[#04244d] shadow-lg transition hover:brightness-105 active:scale-[0.99]"
            >
              <Calendar className="h-4 w-4 text-[#04244d]" aria-hidden="true" />
              <span>{t('confirmBooking')}</span>
            </button>

            <div className="flex items-center justify-between text-[11px] text-sky-100/85">
              <span className="inline-flex items-center gap-1">
                <Stethoscope className="h-3.5 w-3.5 text-[#f5e29c]" aria-hidden="true" />
                {selectedDoctor?.name ?? (isRTL ? 'أي أخصائي متاح' : 'Any specialist')}
              </span>
              <span>{paymentMode === 'insurance' ? 'UAE Direct Billing' : 'Cash / Clinic Offers'}</span>
            </div>

            {sent && (
              <p
                role="status"
                className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#f5e29c]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{t('whatsappDraftOpened')}</span>
              </p>
            )}
          </motion.form>
        </div>
      </section>

      {/* Compact Gold-Trimmed Insurance & Location Bar */}
      <section className="border-t border-[#e7d8a6]/75 bg-white py-5">
        <div className="container-wide flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-extrabold tracking-wider text-[#04244d] uppercase">
              {isRTL ? 'التأمين:' : 'Insurance:'}
            </span>
            {INSURANCE_NETWORKS.map((name) => (
              <span
                key={name}
                className="royal-gold-pill rounded-full bg-[#f6fbff] px-2.5 py-0.5 text-[11px] font-bold text-[#04244d]"
              >
                {name}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs font-bold">
            <Link href="/doctors" className="text-[#385b80] hover:text-[#04244d]">
              {t('doctors')}
            </Link>
            <Link href="/insurance" className="text-[#0a68c7] hover:underline">
              {t('insurance')} →
            </Link>
          </div>
        </div>
      </section>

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
            href={directWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
          >
            <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
            <span>{t('whatsapp')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}