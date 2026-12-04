'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/site';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > 600;
      setShowTop((prev) => (prev !== shouldShow ? shouldShow : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* GPU-composited scroll progress bar */}
      <motion.div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary via-accent to-primary will-change-transform"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      {/* Floating action buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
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