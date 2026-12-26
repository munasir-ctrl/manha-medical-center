// app/manifest.ts
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Manha by Well Care Medical Center LLC',
    short_name: 'Manha MC',
    description:
      'Refined medical, dental, orthodontic, laboratory, and Hijama care in Commercial Muwailah, Sharjah. Open daily 09:00–22:30.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f366e',
    icons: [
      { src: '/logo.png', sizes: '192x192', type: 'image/png' },
      { src: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}