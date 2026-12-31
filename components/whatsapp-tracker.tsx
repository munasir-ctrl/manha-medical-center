'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
  }
}

export function trackWhatsAppClick(label: string, destination?: string) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', {
      event_category: 'engagement',
      event_label: label,
      link_url: destination ?? '',
      page_path: window.location.pathname,
    });
  }
}

export function WhatsAppTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.href || '';
      if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        const label =
          anchor.getAttribute('aria-label') ||
          anchor.textContent?.trim() ||
          'WhatsApp Link';
        trackWhatsAppClick(label, href);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}