'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp, Calendar, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site';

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

  return (
    <>
      {/* GPU-composited scroll progress bar */}
      <motion.div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary via-accent to-primary will-change-transform"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Mobile Scroll-to-Top Pill (above bottom bar) */}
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
            className="glass focus-ring fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full shadow-md active:scale-95 md:hidden"
          >
            <ArrowUp className="h-4 w-4 text-foreground" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Thumb-Zone Quick Action Bar (< md) */}
      <div
        role="region"
        aria-label="Quick clinic actions"
        className="pb-safe fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 px-3 pt-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href={`tel:${siteConfig.phone}`}
            aria-label="Call clinic"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground shadow-2xs transition-transform active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 shrink-0 text-primary" />
            <span>Call</span>
          </a>

          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 text-xs font-semibold text-white shadow-2xs transition-transform active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="/book"
            aria-label="Book appointment"
            className="focus-ring flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#21438f] px-3 text-xs font-semibold text-white shadow-2xs transition-transform active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4 shrink-0 text-[#3bc3f3]" />
            <span>Book</span>
          </Link>
        </div>
      </div>

      {/* Desktop Floating Action Stack (>= md) */}
      <div className="fixed bottom-6 right-6 z-50 hidden flex-col items-end gap-3 md:flex">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={scrollToTop}
              className="glass focus-ring flex h-11 w-11 items-center justify-center rounded-full shadow-lg hover:bg-muted"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="focus-ring group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-105 will-change-transform"
        >
          <MessageCircle className="relative h-6 w-6" />
        </a>

        <a
          href={`tel:${siteConfig.phone}`}
          aria-label="Call now"
          className="focus-ring flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-150 hover:scale-105 will-change-transform"
        >
          <Phone className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}