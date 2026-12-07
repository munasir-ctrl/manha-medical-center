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
  MapPin,
} from 'lucide-react';
import { navLinks } from '@/lib/nav';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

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
  const { lang, toggleLanguage } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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

  return (
    <Fragment>
      {/* Top Luxury Concierge Bar (Desktop) */}
      <div className="hidden border-b border-white/10 bg-[#0B192E] text-white lg:block">
        <div className="container-wide flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6 text-white/80">
            <a
              href={phoneHref}
              className="flex items-center gap-2 font-medium text-white transition-colors hover:text-[#7DD3FC]"
            >
              <Phone className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
            </a>
            <span className="text-white/25" aria-hidden="true">•</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
              <span>
                {siteConfig.address.area}, {siteConfig.address.city}
              </span>
            </span>
            <span className="text-white/25" aria-hidden="true">•</span>
            <span className="tabular-nums">
              {siteConfig.days} ({siteConfig.time})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleLanguage('en')}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                lang === 'en'
                  ? 'bg-white/15 font-semibold text-[#7DD3FC]'
                  : 'text-white/70 hover:text-white'
              )}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => toggleLanguage('ar')}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                lang === 'ar'
                  ? 'bg-white/15 font-semibold text-[#7DD3FC]'
                  : 'text-white/70 hover:text-white'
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
          'sticky top-0 z-40 w-full border-b border-[#0F2342]/10 bg-white/95 backdrop-blur-md transition-shadow duration-200',
          scrolled && 'shadow-md shadow-[#0F2342]/[0.05]'
        )}
      >
        <div className="container-wide flex h-16 items-center justify-between gap-3 lg:h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex min-w-0 items-center rounded-xl py-1 focus:outline-none"
            aria-label={`${siteConfig.name} home`}
          >
            <div className="relative h-10 w-36 shrink-0 sm:h-11 sm:w-44 lg:h-12 lg:w-52">
              <Image
                src="/Logo.png"
                alt={`${siteConfig.name} Logo`}
                fill
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 208px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isOpen = Boolean(link.mega && megaOpen === link.title);
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href + '/'));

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
                      'flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#0F2342]/5 font-semibold text-[#0F2342]'
                        : 'text-[#334966] hover:bg-[#0F2342]/[0.04] hover:text-[#0F2342]'
                    )}
                  >
                    <span>{link.title}</span>
                    {link.mega && (
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-[#64748B] transition-transform duration-150',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {isOpen && link.items && link.items.length > 0 && (
                    <div className="absolute top-full left-1/2 z-50 w-[620px] -translate-x-1/2 pt-2.5">
                      <div className="rounded-2xl border border-[#0F2342]/10 bg-white p-4 shadow-2xl">
                        <div className="grid grid-cols-2 gap-1.5">
                          {link.items.map((item) => {
                            const label = link.title.toLowerCase().includes('doctor')
                              ? `Dr. ${formatDoctorName(item.title)}`
                              : item.title;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F4F7FA]"
                              >
                                <div className="min-w-0 pr-2">
                                  <div className="truncate text-sm font-semibold text-[#0F2342] group-hover:text-[#0284C7]">
                                    {label}
                                  </div>
                                  {item.description && (
                                    <div className="truncate text-xs text-[#64748B]">
                                      {item.description}
                                    </div>
                                  )}
                                </div>
                                <ChevronRight
                                  className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0284C7]"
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
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search clinic services and doctors"
              aria-expanded={searchOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0F2342]/10 bg-[#F8FAFC] text-[#0F2342] transition-colors hover:border-[#0284C7]/40 hover:bg-[#F0F9FF]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={phoneHref}
              className="hidden h-10 items-center gap-2 rounded-xl border border-[#0F2342]/15 bg-white px-3.5 text-xs font-semibold text-[#0F2342] transition-colors hover:bg-[#F8FAFC] md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
              <span>Call Clinic</span>
            </a>

            <Link
              href="/book"
              className="hidden h-10 items-center gap-2 rounded-xl bg-[#0F2342] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1B3866] md:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0F2342]/15 bg-white text-[#0F2342] shadow-2xs transition-colors hover:bg-[#F8FAFC] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#0F2342]/10 bg-white py-3">
            <div className="container-wide">
              <form action="/doctors" method="get" className="flex items-center gap-2.5">
                <Search className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                <input
                  type="search"
                  name="q"
                  autoFocus
                  placeholder="Search doctors, dentistry, orthodontics, lab, or Hijama..."
                  className="min-h-[44px] min-w-0 flex-1 bg-transparent text-base text-[#0F2342] placeholder:text-[#64748B] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[42px] shrink-0 rounded-xl bg-[#0F2342] px-4 text-xs font-semibold text-white hover:bg-[#1B3866]"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F2342]"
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
          {/* Dark Scrim */}
          <div
            className="fixed inset-0 bg-[#091526]/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          {/* Solid Drawer Panel */}
          <aside className="fixed top-0 right-0 flex h-[100dvh] w-[86vw] max-w-sm flex-col justify-between overflow-y-auto bg-white text-[#0F2342] shadow-2xl">
            <div className="p-5">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#0F2342]/10 pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center"
                >
                  <div className="relative h-9 w-36">
                    <Image
                      src="/Logo.png"
                      alt={`${siteConfig.name} Logo`}
                      fill
                      sizes="144px"
                      className="object-contain object-left"
                    />
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0F2342] transition-colors hover:bg-[#E2E8F0]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Language Switcher */}
              <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-[#F1F5F9] p-1">
                <button
                  type="button"
                  onClick={() => toggleLanguage('en')}
                  className={cn(
                    'min-h-[40px] rounded-lg text-xs font-semibold transition-all',
                    lang === 'en'
                      ? 'bg-white text-[#0F2342] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F2342]'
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
                      ? 'bg-white text-[#0F2342] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F2342]'
                  )}
                >
                  العربية
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile menu links">
                {navLinks.map((link) => {
                  const hasItems = Boolean(link.items && link.items.length > 0);
                  const expanded = megaOpen === link.title;
                  const active = pathname === link.href;

                  if (!hasItems) {
                    return (
                      <Link
                        key={link.title}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex min-h-[46px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors',
                          active
                            ? 'bg-[#0F2342] font-semibold text-white'
                            : 'text-[#0F2342] hover:bg-[#F4F7FA]'
                        )}
                      >
                        <span>{link.title}</span>
                        <ChevronRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                      </Link>
                    );
                  }

                  return (
                    <div key={link.title} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => setMegaOpen(expanded ? null : link.title)}
                        aria-expanded={expanded}
                        className="flex min-h-[46px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[15px] font-medium text-[#0F2342] transition-colors hover:bg-[#F4F7FA]"
                      >
                        <span>{link.title}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-[#64748B] transition-transform duration-150',
                            expanded && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {expanded && link.items && (
                        <div className="mt-1 mb-2 ml-3 flex flex-col gap-0.5 border-l-2 border-[#0284C7]/30 pl-3">
                          {link.items.map((item) => {
                            const label = link.title.toLowerCase().includes('doctor')
                              ? `Dr. ${formatDoctorName(item.title)}`
                              : item.title;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#475569] hover:bg-[#F4F7FA] hover:text-[#0F2342]"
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
            <div className="sticky bottom-0 space-y-2.5 border-t border-[#0F2342]/10 bg-white p-5">
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2342] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B3866]"
              >
                <Calendar className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-[#0F2342] transition-colors hover:bg-[#F1F5F9]"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0E8A5F] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B734F]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </Fragment>
  );
}