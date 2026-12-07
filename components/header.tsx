'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  Calendar,
  Search,
  ChevronDown,
  MessageCircle,
  ChevronRight,
  Stethoscope,
  Smile,
  Baby,
  HeartPulse,
  Sparkles,
  Activity,
  ShieldCheck,
  UserCheck,
  Circle,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { navLinks } from '@/lib/nav';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

// Explicit icon map preserves tree-shaking instead of `import * as Icons`
const ICON_MAP: Record<string, LucideIcon> = {
  Stethoscope,
  Smile,
  Baby,
  HeartPulse,
  Sparkles,
  Activity,
  ShieldCheck,
  UserCheck,
  Calendar,
  Phone,
  Circle,
};

const getTranslationKey = (str: string) => {
  return str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
};

const formatDoctorName = (name: string) => {
  const clean = name.startsWith('dr-') ? name.replace('dr-', '') : name;
  const spaced = clean.replace(/([a-z])([A-Z])/g, '$1 $2');
  return spaced
    .split(/[- ]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to inquire about an appointment.`
  );

  return (
    <Fragment>
      {/* Top Bar (Desktop) */}
      <div className="hidden border-b border-[#38BDF8]/20 bg-gradient-to-r from-[#13294B] via-[#1A3662] to-[#0E1E38] text-white lg:block">
        <div className="container-wide flex items-center justify-between py-2 text-xs tracking-wide">
          <div className="flex items-center gap-6">
            <a
              href={phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-[#5CE1E6]"
            >
              <Phone className="h-3.5 w-3.5 text-[#5CE1E6]" aria-hidden="true" />
              <span className="font-medium tabular-nums">{siteConfig.phoneDisplay}</span>
            </a>
            <span className="flex items-center gap-1.5 text-white/80">
              <span className="h-1 w-1 rounded-full bg-[#5CE1E6]" aria-hidden="true" />
              <span>
                {siteConfig.address.area}, {siteConfig.address.city} • {siteConfig.time}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/90">
            <button
              type="button"
              onClick={() => toggleLanguage('en')}
              className={cn(
                'rounded px-2.5 py-0.5 transition-colors hover:text-[#5CE1E6]',
                lang === 'en' &&
                  'font-semibold text-[#5CE1E6] underline decoration-[#5CE1E6]/60 underline-offset-4'
              )}
            >
              English
            </button>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => toggleLanguage('ar')}
              className={cn(
                'rounded px-2.5 py-0.5 transition-colors hover:text-[#5CE1E6]',
                lang === 'ar' &&
                  'font-semibold text-[#5CE1E6] underline decoration-[#5CE1E6]/60 underline-offset-4'
              )}
            >
              العربية
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          'pt-safe sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-md transition-shadow duration-200',
          scrolled && 'shadow-md shadow-[#13294B]/[0.05]'
        )}
      >
        <div className="container-wide">
          <div className="flex h-16 items-center justify-between gap-2 sm:gap-4 lg:h-20">
            {/* Brand Logo */}
            <Link
              href="/"
              className="focus-ring flex min-w-0 items-center rounded-lg py-1"
              aria-label={`${siteConfig.name} home`}
            >
              <div className="relative h-10 w-36 shrink-0 sm:h-12 sm:w-48 lg:h-14 lg:w-60">
                <Image
                  src="/Logo.png"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  sizes="(max-width: 640px) 144px, (max-width: 1024px) 192px, 240px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => {
                const navKey = getTranslationKey(link.title);
                const isOpen = Boolean(link.mega && megaOpen === link.title);

                return (
                  <div
                    key={link.title}
                    className="relative"
                    onMouseEnter={() => link.mega && setMegaOpen(link.title)}
                    onMouseLeave={() => setMegaOpen(null)}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'focus-ring flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-[#0088A8]',
                        pathname === link.href || pathname.startsWith(link.href + '/')
                          ? 'font-semibold text-[#13294B] dark:text-foreground'
                          : 'text-foreground/80'
                      )}
                    >
                      <span>{t(navKey) || link.title}</span>
                      {link.mega && (
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-150',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      )}
                    </Link>

                    {/* Mega Menu */}
                    <AnimatePresence>
                      {isOpen && link.items && link.items.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute top-full left-1/2 z-50 w-[640px] -translate-x-1/2 pt-3"
                        >
                          <div className="glass rounded-2xl border border-border/70 bg-background/95 p-4 shadow-xl">
                            <div className="grid grid-cols-2 gap-1">
                              {link.items.map((item) => {
                                const Icon = ICON_MAP[item.icon] || Circle;
                                const itemKey = getTranslationKey(item.title);
                                const displayTitle = link.title.toLowerCase().includes('doctor')
                                  ? `Dr. ${formatDoctorName(item.title)}`
                                  : t(itemKey) || item.title;

                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#13294B]/5"
                                  >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#13294B]/10 text-[#13294B] transition-colors group-hover:bg-[#13294B] group-hover:text-white">
                                      <Icon className="h-5 w-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                      <div className="text-sm font-semibold text-foreground">
                                        {displayTitle}
                                      </div>
                                      <div className="text-xs text-muted-foreground">
                                        {item.description}
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                              <span className="text-xs text-muted-foreground">
                                {link.items.length} {t(navKey) || link.title}
                              </span>
                              <Link
                                href={link.href}
                                className="flex items-center gap-1 text-xs font-semibold text-[#0088A8] hover:underline"
                              >
                                <span>{t('seeAll') || 'View all'}</span>
                                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 rounded-full"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Toggle search"
                aria-expanded={searchOpen}
              >
                <Search className="h-5 w-5" aria-hidden="true" />
              </Button>
              <ThemeToggle />
              <Button
                asChild
                variant="outline"
                size="sm"
                className="hidden border-[#13294B]/25 text-[#13294B] hover:bg-[#13294B]/5 dark:border-border dark:text-foreground md:inline-flex"
              >
                <a href={phoneHref} className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-[#0088A8]" aria-hidden="true" />
                  <span>{t('call') || 'Call'}</span>
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className="hidden bg-[#13294B] text-white hover:bg-[#1D3B6B] md:inline-flex"
              >
                <Link href="/book" className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#5CE1E6]" aria-hidden="true" />
                  <span>{t('bookAppointment') || 'Book Appointment'}</span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="overflow-hidden border-t border-border bg-background"
            >
              <div className="container-wide py-3 sm:py-4">
                <form action="/doctors" method="get" className="flex items-center gap-2">
                  <Search
                    className="h-5 w-5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    name="q"
                    placeholder={
                      t('searchPlaceholder') || 'Search doctors, specialties, or treatments...'
                    }
                    className="min-h-[44px] min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
                    autoFocus
                    aria-label="Search doctors, specialties, or treatments"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="min-h-[40px] shrink-0 bg-[#13294B] text-white hover:bg-[#1D3B6B]"
                  >
                    Search
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 shrink-0 sm:hidden"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <div
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pb-safe pt-safe absolute top-0 right-0 flex h-[100dvh] w-[88vw] max-w-sm flex-col justify-between overflow-y-auto bg-background p-5 shadow-2xl will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-4">
                  <Link href="/" className="flex items-center">
                    <div className="relative h-10 w-40 shrink-0">
                      <Image
                        src="/Logo.png"
                        alt={`${siteConfig.name} Logo`}
                        fill
                        sizes="160px"
                        className="object-contain object-left"
                      />
                    </div>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11 rounded-full"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                  >
                    <X className="h-6 w-6" aria-hidden="true" />
                  </Button>
                </div>

                {/* Mobile Language Toggle */}
                <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/70 p-1">
                  <button
                    type="button"
                    onClick={() => toggleLanguage('en')}
                    className={cn(
                      'min-h-[44px] flex-1 rounded-lg text-xs font-semibold transition-colors',
                      lang === 'en'
                        ? 'bg-background text-[#13294B] shadow-xs dark:text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleLanguage('ar')}
                    className={cn(
                      'min-h-[44px] flex-1 rounded-lg text-xs font-semibold transition-colors',
                      lang === 'ar'
                        ? 'bg-background text-[#13294B] shadow-xs dark:text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    العربية
                  </button>
                </div>

                <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile navigation">
                  {navLinks.map((link) => {
                    const navKey = getTranslationKey(link.title);
                    const isExpanded = megaOpen === link.title;
                    const hasSubItems = Boolean(link.items && link.items.length > 0);

                    return (
                      <div key={link.title}>
                        {hasSubItems ? (
                          <Fragment>
                            <button
                              type="button"
                              onClick={() => setMegaOpen(isExpanded ? null : link.title)}
                              aria-expanded={isExpanded}
                              className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-medium hover:bg-muted active:bg-muted"
                            >
                              <span>{t(navKey) || link.title}</span>
                              <ChevronDown
                                className={cn(
                                  'h-4 w-4 shrink-0 transition-transform duration-150',
                                  isExpanded && 'rotate-180'
                                )}
                                aria-hidden="true"
                              />
                            </button>
                            <AnimatePresence>
                              {isExpanded && link.items && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.18 }}
                                  className="overflow-hidden"
                                >
                                  <div className="my-1 ml-3 flex flex-col gap-0.5 border-l-2 border-[#13294B]/20 pl-3">
                                    {link.items.map((item) => {
                                      const itemKey = getTranslationKey(item.title);
                                      const mobileTitle = link.title.toLowerCase().includes('doctor')
                                        ? `Dr. ${formatDoctorName(item.title)}`
                                        : t(itemKey) || item.title;

                                      return (
                                        <Link
                                          key={item.href}
                                          href={item.href}
                                          className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-[#0088A8] active:bg-muted"
                                        >
                                          {mobileTitle}
                                        </Link>
                                      );
                                    })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </Fragment>
                        ) : (
                          <Link
                            href={link.href}
                            className={cn(
                              'flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-base font-medium hover:bg-muted active:bg-muted',
                              pathname === link.href &&
                                'bg-[#13294B]/10 font-semibold text-[#13294B] dark:text-foreground'
                            )}
                          >
                            {t(navKey) || link.title}
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-border/60 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] w-full bg-[#13294B] text-white hover:bg-[#1D3B6B]"
                >
                  <Link href="/book" className="flex items-center justify-center gap-2">
                    <Calendar className="h-5 w-5 text-[#5CE1E6]" aria-hidden="true" />
                    <span>{t('bookAppointment') || 'Book Appointment'}</span>
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-2.5">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="min-h-[48px] w-full border-[#13294B]/25 text-[#13294B] hover:bg-[#13294B]/5 dark:border-border dark:text-foreground"
                  >
                    <a href={phoneHref} className="flex items-center justify-center gap-2">
                      <Phone className="h-4 w-4 text-[#0088A8]" aria-hidden="true" />
                      <span>{t('call') || 'Call'}</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="min-h-[48px] w-full bg-[#25D366]/10 text-[#1b9e4b] hover:bg-[#25D366]/20 dark:text-[#25D366]"
                  >
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Fragment>
  );
}