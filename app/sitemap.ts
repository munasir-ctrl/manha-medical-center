import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { articles, blogCategories } from '@/lib/blog';

const BUILD_DATE = new Date('2026-12-26T00:00:00.000Z');

function safeDate(value?: string | Date | null, fallback = BUILD_DATE): Date {
  if (!value) return fallback;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function cleanSlug(slug: string): string {
  return slug.trim().replace(/^\/+|\/+$/g, '');
}

function toAbsoluteAsset(base: string, path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.trim().replace(/\/+$/, '');
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  const addEntry = (item: MetadataRoute.Sitemap[number]) => {
    if (!entries.has(item.url)) {
      entries.set(item.url, item);
    }
  };

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: BUILD_DATE, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/doctors`, lastModified: BUILD_DATE, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/departments`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/book`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/health-packages`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/insurance`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, lastModified: BUILD_DATE, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/faqs`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/about`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: BUILD_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/privacy-policy`, lastModified: BUILD_DATE, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: BUILD_DATE, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/cookie-policy`, lastModified: BUILD_DATE, changeFrequency: 'yearly', priority: 0.3 },
  ];

  staticPages.forEach(addEntry);

  departments.forEach((d) => {
    const slug = cleanSlug(d.slug);
    if (!slug) return;
    addEntry({
      url: `${base}/departments/${slug}`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  });

  doctors.forEach((d) => {
    const slug = cleanSlug(d.slug);
    if (!slug) return;
    const doctorImage = toAbsoluteAsset(base, d.image);
    addEntry({
      url: `${base}/doctors/${slug}`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.85,
      ...(doctorImage ? { images: [doctorImage] } : {}),
    });
  });

  articles.forEach((a) => {
    const slug = cleanSlug(a.slug);
    if (!slug) return;
    addEntry({
      url: `${base}/blog/${slug}`,
      lastModified: safeDate(a.dateModified || a.datePublished),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  });

  blogCategories.forEach((c) => {
    const rawSlug = typeof c === 'string' ? c : c.slug;
    const slug = cleanSlug(rawSlug);
    if (!slug) return;
    addEntry({
      url: `${base}/blog/category/${slug}`,
      lastModified: BUILD_DATE,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  });

  return Array.from(entries.values());
}