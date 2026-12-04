import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FloatingActions } from '@/components/floating-actions';
import { LanguageProvider } from '@/context/LanguageContext';
import { siteConfig } from '@/lib/site';
import { organizationSchema } from '@/lib/schema';

export const metadata: Metadata = {
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#ffffff',
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'Manha Medical Center (formerly Wellcare Medical Center) in Muwaileh, Sharjah. Trusted multi-specialty clinic for family medicine, gynecology, dentistry, orthodontics, and Hijama therapy.',
  keywords: [
    'Manha Medical Center Sharjah',
    'Wellcare Medical Center Sharjah',
    'medical clinic in Muwaileh Sharjah',
    'best clinic near Nesto Hypermarket Muwaileh Sharjah',
    'family medicine Sharjah UAE',
    'gynecology and obstetrics Sharjah',
    'dentist and orthodontist Sharjah',
    'Hijama therapy Sharjah',
    'multi-specialty medical center Sharjah',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Manha Medical Center (Wellcare Medical Center) — Expert family medicine, gynecology, dental, orthodontic, and Hijama care in Muwaileh, Sharjah.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Manha Medical Center in Muwaileh, Sharjah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Expert multi-specialty healthcare at Manha Medical Center (Wellcare Medical Center) in Muwaileh, Sharjah.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.webmanifest',
  category: 'medical',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">
        <LanguageProvider>
          <ThemeProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
            <FloatingActions />
          </ThemeProvider>
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
      </body>
    </html>
  );
}