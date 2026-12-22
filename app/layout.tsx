import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FloatingActions } from '@/components/floating-actions';
import { LanguageProvider } from '@/context/LanguageContext';
import { siteConfig } from '@/lib/site';
import { organizationSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    viewportFit: 'cover',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#21438f' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah, UAE. Multi-specialty clinic for family medicine, pediatrics, gynecology, general dentistry, orthodontics, laboratory, and Hijama therapy.',
  keywords: [
    'Manha by Well Care Medical Center LLC',
    'Manha by Wellcare Medical Center Sharjah',
    'Manha Medical Center Sharjah',
    'Wellcare Medical Center Sharjah',
    'medical clinic in Commercial Muwailah Sharjah',
    'clinic near Nesto Hypermarket Muwailah Sharjah',
    'clinic near Med7 Pharmacy Muwailah',
    'family medicine Sharjah UAE',
    'gynecology and pediatrics Sharjah',
    'dentist and orthodontist Sharjah',
    'Hijama therapy Sharjah',
    'multi-specialty medical center Sharjah',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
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
    languages: {
      'en-AE': './',
      'ar-AE': './',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    alternateLocale: ['ar_AE'],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Manha by Well Care Medical Center LLC — Multi-specialty family medicine, pediatrics, gynecology, dental, orthodontic, lab, and Hijama care in Commercial Muwailah, Sharjah.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah, UAE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description:
      'Multi-specialty healthcare at Manha by Well Care Medical Center LLC in Commercial Muwailah, Sharjah.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [{ url: '/logo.png', type: 'image/png' }],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  manifest: '/manifest.webmanifest',
  category: 'medical',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip scroll-smooth" suppressHydrationWarning>
      <body className="min-h-[100dvh] w-full overflow-x-clip bg-background font-sans text-foreground antialiased selection:bg-primary/20">
        <LanguageProvider>
          <ThemeProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:min-h-[44px] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="w-full min-w-0 pb-24 md:pb-0">
              {children}
            </main>
            <Footer />
            <FloatingActions />
          </ThemeProvider>
        </LanguageProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema()) }}
        />
      </body>
    </html>
  );
}