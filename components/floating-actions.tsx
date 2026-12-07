'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp, Calendar, MessageCircle, Phone } from 'lucide-react';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > 500;
      setShowTop((prev) => (prev !== shouldShow ? shouldShow : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I would like to book an appointment.`
  );

  return (
    <>
      {/* Top scroll progress indicator */}
      <motion.div
        className="pointer-events-none fixed top-0 right-0 left-0 z-[45] h-0.5 origin-left bg-gradient-to-r from-[#0F2342] via-[#0284C7] to-[#D4AF6A] will-change-transform"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Mobile Scroll-to-Top Pill */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="focus-ring fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#0F2342]/15 bg-white text-[#0F2342] shadow-md transition-colors hover:bg-[#F8FAFC] active:scale-95 md:hidden"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Thumb-Zone Quick Action Bar (< md) */}
      <div
        role="region"
        aria-label="Quick clinic actions"
        className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-[#0F2342]/10 bg-white/95 px-3 pt-2.5 shadow-[0_-8px_24px_rgba(15,35,66,0.08)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={phoneHref}
            aria-label="Call clinic"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#0F2342]/15 bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F2342] shadow-2xs transition-colors hover:bg-[#F1F5F9] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0E8A5F] px-3 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#0B734F] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/book"
            aria-label="Book appointment"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0F2342] px-3 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#1B3866] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
            <span>Book</span>
          </Link>
        </div>
      </div>

      {/* Desktop Floating Action Stack (>= md) */}
      <div className="fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 md:flex">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={scrollToTop}
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-[#0F2342]/15 bg-white text-[#0F2342] shadow-lg transition-colors hover:bg-[#F8FAFC]"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="focus-ring group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0E8A5F] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#0B734F] will-change-transform"
        >
          <MessageCircle className="relative h-6 w-6" aria-hidden="true" />
        </a>

        <a
          href={phoneHref}
          aria-label="Call now"
          className="focus-ring flex h-14 w-14 items-center justify-center rounded-full bg-[#0F2342] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#1B3866] will-change-transform"
        >
          <Phone className="h-6 w-6 text-[#7DD3FC]" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}