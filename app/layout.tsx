import './globals.css';
import { Suspense } from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FloatingActions } from '@/components/floating-actions';
<<<<<<< HEAD
import { WhatsAppTracker } from '@/components/whatsapp-tracker';
=======
import { AnalyticsTracker } from '@/components/analytics-tracker';
>>>>>>> 59cc86ef4d36beb72d0387cff1aa2427f1080cf8
import { LanguageProvider } from '@/context/LanguageContext';
import { siteConfig } from '@/lib/site';
import { organizationSchema, serializeJsonLd } from '@/lib/schema';

const GA_MEASUREMENT_ID = 'G-MY7NRQP0R9';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    viewportFit: 'cover',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#05336b' },
    { media: '(prefers-color-scheme: dark)', color: '#051428' },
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
    <html
      lang="en"
      dir="ltr"
      className={`${jakartaSans.variable} ${ibmArabic.variable} overflow-x-clip scroll-smooth`}
      suppressHydrationWarning
    >
<<<<<<< HEAD
      <body className="min-h-[100dvh] w-full overflow-x-clip bg-[#f4faff] font-sans text-[#07264d] antialiased selection:bg-[#00c6ff]/25 selection:text-[#05336b]">
        {/* Google Analytics 4 (All Pages) */}
=======
      <body className="min-h-[100dvh] w-full overflow-x-clip bg-white font-sans text-[#0f2540] antialiased selection:bg-[#2cc4d3]/25">
>>>>>>> 59cc86ef4d36beb72d0387cff1aa2427f1080cf8
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
<<<<<<< HEAD
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
=======
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
>>>>>>> 59cc86ef4d36beb72d0387cff1aa2427f1080cf8
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
<<<<<<< HEAD

        <WhatsAppTracker />

=======
        <Suspense fallback={null}>
          <AnalyticsTracker measurementId={GA_MEASUREMENT_ID} />
        </Suspense>
>>>>>>> 59cc86ef4d36beb72d0387cff1aa2427f1080cf8
        <LanguageProvider>
          <ThemeProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:min-h-[44px] focus:rounded-xl focus:bg-gradient-to-r focus:from-[#05336b] focus:to-[#0077c8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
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