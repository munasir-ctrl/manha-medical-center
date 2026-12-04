import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { articles, blogCategories } from '@/lib/blog';

function safeDate(value?: string | Date, fallback = new Date('2026-12-01')): Date {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/+$/, '');
  const monthlyUpdate = new Date('2026-12-01');

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: monthlyUpdate, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/departments`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/doctors`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/health-packages`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/insurance`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/book`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/blog`, lastModified: monthlyUpdate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/faqs`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/about`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`, lastModified: monthlyUpdate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/privacy-policy`, lastModified: monthlyUpdate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: monthlyUpdate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/cookie-policy`, lastModified: monthlyUpdate, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const deptPages: MetadataRoute.Sitemap = departments.map((d) => ({
    url: `${base}/departments/${d.slug}`,
    lastModified: monthlyUpdate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const doctorPages: MetadataRoute.Sitemap = doctors.map((d) => ({
    url: `${base}/doctors/${d.slug}`,
    lastModified: monthlyUpdate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: safeDate(a.dateModified || a.datePublished),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const categoryPages: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: `${base}/blog/category/${c.slug}`,
    lastModified: monthlyUpdate,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticPages, ...deptPages, ...doctorPages, ...articlePages, ...categoryPages];
}