'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  Calendar,
  Search,
  ChevronDown,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Clock,
} from 'lucide-react';
import { navLinks } from '@/lib/nav';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useLanguage, type TranslationKey } from '@/context/LanguageContext';

const NAV_KEY_MAP: Record<string, TranslationKey> = {
  home: 'home',
  departments: 'departments',
  doctors: 'doctors',
  'health packages': 'healthPackages',
  insurance: 'insurance',
  contact: 'contact',
  blog: 'blog',
  about: 'about',
  careers: 'careers',
  faqs: 'faqs',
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
  const pathname = usePathname() ?? '/';
  const { lang, isRTL, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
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
    const prev = document.body.style.overflow;
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

  const localizeNavTitle = (title: string) => {
    const key = NAV_KEY_MAP[title.trim().toLowerCase()];
    return key ? t(key) : title;
  };

  const ChevronDir = isRTL ? ChevronLeft : ChevronRight;

  return (
    <Fragment>
      {/* Top Concierge Bar (Desktop) */}
      <div className="hidden border-b border-white/10 bg-[#0f366e] text-white lg:block">
        <div className="container-wide flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-5 text-slate-200">
            <a
              href={phoneHref}
              className="flex items-center gap-2 font-medium text-white transition-colors hover:text-[#7ae3ed]"
            >
              <Phone className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {siteConfig.phoneDisplay}
              </span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
              <span>{t('commercialMuwailah')}</span>
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
              <span>
                {siteConfig.days} • {siteConfig.time}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#7ae3ed] transition-colors hover:bg-white/10 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('whatsapp')}</span>
            </a>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-1 rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                onClick={() => toggleLanguage('en')}
                className={cn(
                  'rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors',
                  lang === 'en'
                    ? 'bg-white font-semibold text-[#0f366e]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => toggleLanguage('ar')}
                className={cn(
                  'rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors',
                  lang === 'ar'
                    ? 'bg-white font-semibold text-[#0f366e]'
                    : 'text-white/80 hover:text-white'
                )}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b border-[#dde9ef] bg-white/95 backdrop-blur-md transition-all duration-200',
          scrolled && 'border-[#2cc4d3]/25 shadow-lg shadow-[#0f366e]/[0.07]'
        )}
      >
        <div className="container-wide flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex min-w-0 items-center rounded-xl py-1 focus:outline-none"
            aria-label={`${siteConfig.name} ${t('home')}`}
          >
            <div className="relative h-10 w-36 shrink-0 sm:h-11 sm:w-44 lg:h-12 lg:w-52">
              <Image
                src="/logo.png"
                alt={`${siteConfig.name} Logo`}
                fill
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 208px"
                className={cn('object-contain', isRTL ? 'object-right' : 'object-left')}
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const safeHref = link.href || '/';
              const isOpen = Boolean(link.mega && megaOpen === link.title);
              const isActive =
                pathname === safeHref ||
                (safeHref !== '/' && pathname.startsWith(safeHref + '/'));
              const localizedTitle = localizeNavTitle(link.title);
              const validItems = (link.items ?? []).filter((item) => Boolean(item?.href));

              return (
                <div
                  key={link.title}
                  className="relative"
                  onMouseEnter={() => link.mega && setMegaOpen(link.title)}
                  onMouseLeave={() => setMegaOpen(null)}
                >
                  <Link
                    href={safeHref}
                    className={cn(
                      'relative flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'font-semibold text-[#0f366e]'
                        : 'text-[#4f667d] hover:bg-[#f4f9fb] hover:text-[#0f366e]'
                    )}
                  >
                    <span>{localizedTitle}</span>
                    {link.mega && (
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-[#5d738a] transition-transform duration-150',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <span
                        className="absolute inset-x-3 -bottom-[1.05rem] h-0.5 rounded-full bg-[#2cc4d3]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {isOpen && validItems.length > 0 && (
                    <div className="absolute top-full left-1/2 z-50 w-[640px] -translate-x-1/2 pt-3">
                      <div className="rounded-2xl border border-[#dde9ef] bg-white p-4 shadow-2xl ring-1 ring-[#0f366e]/5">
                        <div className="mb-2.5 flex items-center justify-between border-b border-[#eef4f8] px-3 pb-2">
                          <span className="text-[11px] font-bold tracking-widest text-[#008ca0] uppercase">
                            {localizedTitle}
                          </span>
                          <Link
                            href={safeHref}
                            className="text-xs font-semibold text-[#0f366e] hover:text-[#008ca0]"
                          >
                            {t('viewAll')}
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {validItems.map((item) => {
                            const label = link.title.toLowerCase().includes('doctor')
                              ? `Dr. ${formatDoctorName(item.title)}`
                              : item.title;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#f4f9fb]"
                              >
                                <div className="min-w-0 pe-2">
                                  <div className="truncate text-sm font-semibold text-[#0f366e] group-hover:text-[#008ca0]">
                                    {label}
                                  </div>
                                  {item.description && (
                                    <div className="truncate text-xs text-[#5d738a]">
                                      {item.description}
                                    </div>
                                  )}
                                </div>
                                <ChevronDir
                                  className="h-4 w-4 shrink-0 text-[#8ea1b5] transition-transform group-hover:text-[#008ca0]"
                                  aria-hidden="true"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={t('search')}
              aria-expanded={searchOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dde9ef] bg-[#f7fafc] text-[#0f366e] transition-colors hover:border-[#2cc4d3] hover:bg-[#eef9fb]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={phoneHref}
              className="hidden h-10 items-center gap-2 rounded-xl border border-[#dde9ef] bg-white px-3.5 text-xs font-semibold text-[#0f366e] transition-colors hover:border-[#2cc4d3] hover:bg-[#f7fafc] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#008ca0]" aria-hidden="true" />
              <span>{t('callClinic')}</span>
            </a>

            <Link
              href="/book"
              className="hidden h-10 items-center gap-2 rounded-xl bg-[#0f366e] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#17488e] active:scale-[0.99] md:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5 text-[#2cc4d3]" aria-hidden="true" />
              <span>{t('bookAppointment')}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde9ef] bg-white text-[#0f366e] shadow-2xs transition-colors hover:bg-[#f7fafc] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#dde9ef] bg-white py-3">
            <div className="container-wide">
              <form action="/doctors" method="get" className="flex items-center gap-2.5">
                <Search className="h-4 w-4 shrink-0 text-[#5d738a]" aria-hidden="true" />
                <input
                  type="search"
                  name="q"
                  autoFocus
                  placeholder={t('searchPlaceholder')}
                  className="min-h-[44px] min-w-0 flex-1 bg-transparent text-base text-[#0f2540] placeholder:text-[#8ea1b5] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[42px] shrink-0 rounded-xl bg-[#0f366e] px-4 text-xs font-semibold text-white hover:bg-[#17488e]"
                >
                  {t('search')}
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label={t('close')}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#5d738a] hover:bg-[#f7fafc] hover:text-[#0f366e]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Solid Opaque Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[999] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-[#07162b]/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          <aside
            className={cn(
              'fixed top-0 flex h-[100dvh] w-[86vw] max-w-sm flex-col justify-between overflow-y-auto bg-white text-[#0f2540] shadow-2xl',
              isRTL ? 'left-0' : 'right-0'
            )}
          >
            <div className="p-5">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#dde9ef] pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center"
                >
                  <div className="relative h-9 w-36">
                    <Image
                      src="/logo.png"
                      alt={`${siteConfig.name} Logo`}
                      fill
                      sizes="144px"
                      className={cn('object-contain', isRTL ? 'object-right' : 'object-left')}
                    />
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t('close')}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7fafc] text-[#0f366e] transition-colors hover:bg-[#eef9fb]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Language Switcher */}
              <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[#f7fafc] p-1">
                <button
                  type="button"
                  onClick={() => toggleLanguage('en')}
                  className={cn(
                    'min-h-[40px] rounded-lg text-xs font-semibold transition-all',
                    lang === 'en'
                      ? 'bg-white text-[#0f366e] shadow-xs'
                      : 'text-[#5d738a] hover:text-[#0f366e]'
                  )}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => toggleLanguage('ar')}
                  className={cn(
                    'min-h-[40px] rounded-lg text-xs font-semibold transition-all',
                    lang === 'ar'
                      ? 'bg-white text-[#0f366e] shadow-xs'
                      : 'text-[#5d738a] hover:text-[#0f366e]'
                  )}
                >
                  العربية
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile menu links">
                {navLinks.map((link) => {
                  const safeHref = link.href || '/';
                  const validItems = (link.items ?? []).filter((item) => Boolean(item?.href));
                  const hasItems = validItems.length > 0;
                  const expanded = megaOpen === link.title;
                  const active = pathname === safeHref;
                  const localizedTitle = localizeNavTitle(link.title);

                  if (!hasItems) {
                    return (
                      <Link
                        key={link.title}
                        href={safeHref}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex min-h-[46px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors',
                          active
                            ? 'bg-[#0f366e] font-semibold text-white'
                            : 'text-[#0f366e] hover:bg-[#f7fafc]'
                        )}
                      >
                        <span>{localizedTitle}</span>
                        <ChevronDir className="h-4 w-4 opacity-50" aria-hidden="true" />
                      </Link>
                    );
                  }

                  return (
                    <div key={link.title} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => setMegaOpen(expanded ? null : link.title)}
                        aria-expanded={expanded}
                        className="flex min-h-[46px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-[15px] font-medium text-[#0f366e] transition-colors hover:bg-[#f7fafc]"
                      >
                        <span>{localizedTitle}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-[#5d738a] transition-transform duration-150',
                            expanded && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {expanded && (
                        <div
                          className={cn(
                            'mt-1 mb-2 flex flex-col gap-0.5 border-[#2cc4d3]/50',
                            isRTL ? 'mr-3 border-r-2 pr-3' : 'ml-3 border-l-2 pl-3'
                          )}
                        >
                          {validItems.map((item) => {
                            const label = link.title.toLowerCase().includes('doctor')
                              ? `Dr. ${formatDoctorName(item.title)}`
                              : item.title;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#4f667d] hover:bg-[#f7fafc] hover:text-[#0f366e]"
                              >
                                {label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Pinned Bottom Action Stack */}
            <div className="sticky bottom-0 space-y-2.5 border-t border-[#dde9ef] bg-white p-5">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0f366e] px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#17488e]"
              >
                <Calendar className="h-4 w-4 text-[#2cc4d3]" aria-hidden="true" />
                <span>{t('bookAppointment')}</span>
              </Link>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#dde9ef] bg-[#f7fafc] px-3 py-2.5 text-xs font-semibold text-[#0f366e] transition-colors hover:bg-[#eef9fb]"
                >
                  <Phone className="h-4 w-4 text-[#008ca0]" aria-hidden="true" />
                  <span>{t('call')}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0e8a5f] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0b734f]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t('whatsapp')}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </Fragment>
  );
}