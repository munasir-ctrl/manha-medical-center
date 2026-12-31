'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

interface AnalyticsTrackerProps {
  measurementId: string;
}

export function AnalyticsTracker({ measurementId }: AnalyticsTrackerProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    if (typeof window.gtag === 'function') {
      window.gtag('config', measurementId, {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, searchParams, measurementId]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const clickable = target.closest<HTMLElement>(
        'a[href], button[data-track], [role="button"][data-track]'
      );
      if (!clickable) return;

      const href = (clickable.getAttribute('href') || '').trim();
      const dataTrack = (clickable.getAttribute('data-track') || '').toLowerCase();
      const label =
        clickable.getAttribute('aria-label')?.trim() ||
        clickable.textContent?.replace(/\s+/g, ' ').trim() ||
        'unknown';

      const isCall = href.toLowerCase().startsWith('tel:') || dataTrack === 'call';
      const isWhatsApp =
        /(?:wa\.me|whatsapp\.com|api\.whatsapp\.com)/i.test(href) ||
        dataTrack === 'whatsapp';

      if (!isCall && !isWhatsApp) return;

      const eventName = isCall ? 'phone_call_click' : 'whatsapp_click';
      const contactTarget = isCall
        ? href.replace(/^tel:/i, '') || 'button'
        : href || 'button';

      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, {
          event_category: 'engagement',
          event_label: label,
          contact_target: contactTarget,
          link_url: href || undefined,
          page_path: window.location.pathname,
          transport_type: 'beacon',
        });
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);

  return null;
}