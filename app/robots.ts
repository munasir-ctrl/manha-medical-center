// app/robots.ts
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

const DEFAULT_BASE_URL = 'https://manhamc.ae';

const CRAWLERS = [
  '*',
  'Googlebot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Bingbot',
  'Meta-ExternalAgent',
] as const;

export default function robots(): MetadataRoute.Robots {
  const rawUrl = siteConfig.url?.trim() || DEFAULT_BASE_URL;
  const baseUrl = rawUrl.replace(/\/+$/, '');

  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: ['/', '/llms.txt'],
      disallow: ['/api/'],
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}