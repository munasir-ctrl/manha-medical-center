'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, Phone, ShieldCheck, Star, Heart, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CountUp } from '@/components/count-up';
import { siteConfig } from '@/lib/site';

export function Hero() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleInstantBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    router.push(
      `/book?name=${encodeURIComponent(name.trim())}&phone=${encodeURIComponent(phone.trim())}`
    );
  };

  return (
    <section
      className="relative overflow-x-clip bg-gradient-to-b from-primary/5 via-background to-background py-8 sm:py-16 lg:py-32"
      aria-label="Hero"
    >
      {/* Ambient background glow (lighter on mobile for smooth scrolling) */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 hidden h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 top-20 -z-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl sm:h-72 sm:w-72"
        aria-hidden="true"
      />

      <div className="container-wide relative z-10 grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Elite Messaging & Direct Input Booking Card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Status Badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/20 bg-background/85 px-3.5 py-1.5 text-[11px] font-semibold shadow-sm backdrop-blur-md sm:mb-6 sm:px-4 sm:text-xs"
          >
            <span className="flex h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />
            <span className="truncate text-foreground/90">
              Commercial Muwailah, Sharjah • VIP Healthcare
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl"
          >
            Care That Feels <span className="font-serif italic text-primary">Like Home</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-3.5 max-w-xl text-sm font-normal leading-relaxed text-muted-foreground text-pretty sm:mt-6 sm:text-lg"
          >
            {siteConfig.name} brings together elite medical specialists, advanced diagnostics, and a
            deeply personalized concierge approach to your family&apos;s health.
          </motion.p>

          {/* Instant Name & Contact Number Booking Form */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-6 max-w-xl rounded-2xl border border-border/80 bg-card/90 p-4 shadow-xl backdrop-blur-xl sm:mt-8 sm:rounded-3xl sm:p-6 sm:shadow-2xl"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-1 sm:mb-4">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Book Instantly Online</span>
              </span>
              <span className="text-[11px] text-muted-foreground sm:text-xs">
                Secure &amp; Confidential
              </span>
            </div>

            <form onSubmit={handleInstantBooking} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="heroName"
                    className="mb-1 block text-xs font-medium text-muted-foreground"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="heroName"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="min-h-[48px] w-full rounded-xl border border-border/80 bg-background px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="heroPhone"
                    className="mb-1 block text-xs font-medium text-muted-foreground"
                  >
                    Contact Number
                  </label>
                  <input
                    id="heroPhone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="e.g. +971 50 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="min-h-[48px] w-full rounded-xl border border-border/80 bg-background px-4 py-3 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/20 sm:text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center gap-2.5 pt-1.5 sm:flex-row sm:gap-3 sm:pt-2">
                <Button
                  type="submit"
                  size="lg"
                  className="min-h-[48px] w-full rounded-xl font-semibold shadow-lg shadow-primary/25 active:scale-[0.99] sm:flex-1"
                >
                  <Calendar className="mr-2 h-4 w-4 shrink-0" />
                  <span>Book Appointment Now</span>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] w-full rounded-xl border-border font-semibold active:scale-[0.99] sm:w-auto sm:px-5"
                >
                  <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    <span>Call Clinic</span>
                  </a>
                </Button>
              </div>
            </form>

            <div className="mt-3.5 flex items-center justify-center gap-1.5 border-t border-border/40 pt-3 text-center text-[11px] text-muted-foreground sm:mt-4 sm:gap-2 sm:text-xs">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
              <span>Instant confirmation via SMS &amp; WhatsApp</span>
            </div>
          </motion.div>

          {/* Trust badges row */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-5 flex max-w-xl flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-xs text-muted-foreground sm:mt-8 sm:justify-start sm:gap-6 sm:pt-2 sm:text-sm"
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                ))}
              </div>
              <span className="font-bold text-foreground">4.9 / 5</span>
              <span className="text-[11px] sm:text-xs">
                ({siteConfig.rating.count.toLocaleString()} reviews)
              </span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div>
              <span className="font-bold text-foreground">30+</span> Insurance Partners
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Premium Visual & Floating Counters */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative lg:col-span-5"
        >
          <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-border/40 shadow-xl sm:aspect-[4/5] sm:rounded-3xl sm:shadow-2xl">
            <img
              src="https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Doctor consulting with a patient at Manha by Well Care Medical Center LLC"
              className="h-full w-full transform object-cover object-top transition-transform duration-700 hover:scale-105"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          </div>

          {/* Floating Stat Card (stays inside safe mobile viewport margins) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
            className="glass absolute left-3 top-3 rounded-xl border border-white/25 p-2.5 shadow-lg backdrop-blur-xl sm:-left-6 sm:top-10 sm:rounded-2xl sm:p-4 sm:shadow-xl md:-left-8"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary sm:h-12 sm:w-12 sm:rounded-xl sm:bg-primary/10">
                <Heart className="h-4 w-4 sm:h-6 sm:w-6" />
              </div>
              <div>
                <div className="text-lg font-extrabold leading-tight text-foreground sm:text-2xl">
                  <CountUp end={120} suffix="K+" />
                </div>
                <div className="text-[10px] font-medium text-muted-foreground sm:text-xs">
                  Patients Cared For
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary Floating Feature Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass absolute right-3 bottom-3 rounded-xl border border-white/25 p-2.5 shadow-lg backdrop-blur-xl sm:-right-4 sm:bottom-10 sm:rounded-2xl sm:p-4 sm:shadow-xl md:-right-8"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 sm:h-10 sm:w-10 sm:rounded-xl sm:bg-emerald-500/10">
                <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div>
                <div className="text-xs font-bold leading-tight text-foreground sm:text-sm">
                  Multidisciplinary
                </div>
                <div className="text-[10px] font-medium text-muted-foreground sm:text-xs">
                  45+ Expert Specialists
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}