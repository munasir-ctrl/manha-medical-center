import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Manha by Well Care Medical Center LLC',
    short_name: 'Manha MC',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#21438f',
    icons: [
      {
        src: '/logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}