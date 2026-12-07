import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type Crumb = { name: string; url: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-wide pt-4 sm:pt-6">
      <ol className="scrollbar-hide flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-muted-foreground sm:flex-wrap sm:overflow-visible sm:whitespace-normal sm:text-sm">
        {items.map((item, i) => (
          <li key={item.url} className="flex shrink-0 items-center gap-1.5">
            {i < items.length - 1 ? (
              <>
                <Link
                  href={item.url}
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-primary"
                >
                  {item.name}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
              </>
            ) : (
              <span
                aria-current="page"
                className="max-w-[210px] truncate font-medium text-foreground sm:max-w-none"
              >
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}