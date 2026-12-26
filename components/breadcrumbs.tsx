'use client';

import Link from 'next/link';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { isRTL } = useLanguage();
  const Chevron = isRTL ? ChevronLeft : ChevronRight;

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#5d738a]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const safeHref = typeof item.href === 'string' && item.href.trim() ? item.href : '';

          return (
            <li
              key={`${item.label}-${safeHref || 'current'}-${idx}`}
              className="inline-flex items-center gap-1.5"
            >
              {idx > 0 && <Chevron className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {isLast || !safeHref ? (
                <span className="font-semibold text-[#0f366e]">{item.label}</span>
              ) : (
                <Link
                  href={safeHref}
                  className="transition-colors hover:text-[#008ca0] hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}