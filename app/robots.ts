import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.trim().replace(/\/+$/, '');
  const disallowedPaths = ['/api/'];

  const crawlers = [
    '*',
    'Googlebot',
    'Google-Extended',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'PerplexityBot',
    'Applebot',
    'Bingbot',
  ];

  return {
    rules: crawlers.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: disallowedPaths,
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}