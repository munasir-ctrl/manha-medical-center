// app/manifest.ts
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Manha MC',
    description: `Refined medical, dental, orthodontic, laboratory, and Hijama care in ${siteConfig.address.area}, ${siteConfig.address.city}. Open ${siteConfig.days} ${siteConfig.time}.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#f2f8ff',
    theme_color: '#04244d',
    icons: [
      {
        src: '/logo.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Book Appointment',
        short_name: 'Book',
        url: '/book',
        icons: [{ src: '/logo.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Contact & Directions',
        short_name: 'Contact',
        url: '/contact',
        icons: [{ src: '/logo.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}