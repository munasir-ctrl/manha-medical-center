import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  Clock,
  Cookie,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { getPhoneHref, getWhatsAppHref, siteConfig } from '@/lib/site';
import { absoluteUrl, breadcrumbSchema, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Learn how ${siteConfig.name} in ${siteConfig.address.area}, ${siteConfig.address.city} uses cookies and how you can manage your cookie preferences.`,
  alternates: { canonical: absoluteUrl('/cookie-policy') },
  openGraph: {
    title: `Cookie Policy | ${siteConfig.name}`,
    description: `Cookie usage, third-party analytics, and browser preference controls for ${siteConfig.name}.`,
    url: absoluteUrl('/cookie-policy'),
    type: 'website',
  },
};

const COOKIE_TYPES = [
  {
    number: '1',
    title: 'Necessary Cookies',
    description:
      'These cookies are essential for the proper functioning of our website. They enable you to navigate the site, use its features, and access secure areas. Without these cookies, certain services, like online forms or appointments, may not function.',
  },
  {
    number: '2',
    title: 'Performance Cookies',
    description:
      'Performance cookies collect information about how visitors use our website, such as which pages are visited most often and any error messages received. These cookies help us improve our website performance and understand how users interact with our content.',
  },
  {
    number: '3',
    title: 'Functional Cookies',
    description:
      'Functional cookies enable our website to remember your preferences and settings, such as language and location. These cookies enhance the user experience by providing more personalized features and content based on your previous interactions with the site.',
  },
  {
    number: '4',
    title: 'Targeting & Advertising Cookies',
    description:
      `These cookies track your browsing habits and are used to deliver content and advertisements relevant to you. They may also limit the number of times you see an ad and help us measure the effectiveness of our campaigns. Please note that ${siteConfig.name} does not engage in direct advertising on-site but may work with third-party services that use these types of cookies.`,
  },
];

const BROWSER_GUIDES = [
  { name: 'Google Chrome', detail: 'Settings → Privacy and security → Cookies and other site data' },
  { name: 'Mozilla Firefox', detail: 'Settings → Privacy & Security → Cookies and Site Data' },
  { name: 'Safari', detail: 'Settings → Privacy → Manage Website Data' },
  { name: 'Microsoft Edge', detail: 'Settings → Cookies and site permissions → Manage and delete cookies' },
];

export default function CookiePolicyPage() {
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Cookie Policy', url: '/cookie-policy' },
  ];

  const phoneHref = getPhoneHref(siteConfig.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello ${siteConfig.name}, I have a question regarding your Cookie Policy.`
  );

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#f2f8ff] pb-24 text-[#052042] antialiased md:pb-0">
        {/* Royal Gold-Trimmed Header */}
        <section className="bg-royal-glow relative overflow-hidden border-b border-[#e5d49c]/70">
          <div className="container-wide relative z-10 max-w-5xl py-8 sm:py-14">
            <div className="royal-gold-frame relative overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2.25rem] sm:p-9">
              <div
                className="gold-ribbon-top pointer-events-none absolute top-0 right-0 left-0 h-1.5"
                aria-hidden="true"
              />

              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#385b80]"
              >
                {breadcrumbItems.map((c, idx) => (
                  <span key={c.url} className="inline-flex items-center gap-2">
                    {idx > 0 && <span>/</span>}
                    {idx === breadcrumbItems.length - 1 ? (
                      <span className="font-bold text-[#04244d]">{c.name}</span>
                    ) : (
                      <Link href={c.url} className="hover:text-[#0a68c7]">
                        {c.name}
                      </Link>
                    )}
                  </span>
                ))}
              </nav>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#e7d8a6]/75 pb-3.5">
                <span className="royal-gold-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider text-[#04244d] uppercase sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  Legal &amp; Privacy
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#385b80] tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#b88f1d]" aria-hidden="true" />
                  {siteConfig.days} • {siteConfig.time}
                </span>
              </div>

              <div className="max-w-3xl">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#04244d] sm:text-5xl">
                  Cookie <span className="text-gradient">Policy</span>
                </h1>
                <p className="mt-3.5 text-sm leading-relaxed text-[#385b80] sm:text-lg">
                  At <strong className="font-bold text-[#04244d]">{siteConfig.name}</strong>, we are
                  committed to protecting and respecting your privacy. This policy explains what
                  cookies are, how we use them, and how you can manage your preferences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Policy Content */}
        <main className="container-wide max-w-5xl space-y-6 py-10 sm:space-y-8 sm:py-14">
          {/* What Are Cookies */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <Cookie className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                What Are Cookies?
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
              Cookies are small text files stored on your device (computer, tablet, or mobile) when
              you visit a website. They help the website recognize your device and store information
              about your preferences or past actions. Cookies are widely used to make websites work
              more efficiently, provide a better user experience, and enable core functionality. By
              using our website, you agree to the use of cookies in accordance with this policy.
            </p>
          </section>

          {/* Types of Cookies */}
          <section className="royal-gold-frame rounded-3xl p-5 sm:p-8">
            <div className="mb-5">
              <p className="text-[11px] font-extrabold tracking-widest text-[#0a68c7] uppercase sm:text-xs">
                Categories
              </p>
              <h2 className="font-display mt-1 text-xl font-extrabold text-[#04244d] sm:text-2xl">
                Types of Cookies We Use
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {COOKIE_TYPES.map((item) => (
                <article
                  key={item.number}
                  className="royal-gold-pill rounded-2xl bg-white p-5 sm:p-6"
                >
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#fff9e4] text-xs font-extrabold text-[#04244d] tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-display text-base font-extrabold text-[#04244d] sm:text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#385b80] sm:text-sm">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Third-Party Cookies */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                Third-Party Cookies
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
              Some cookies may be set by third-party providers, such as Google Analytics, to analyze
              traffic, provide insights, and help us understand how visitors use our website. These
              third parties may use their cookies for their own purposes. We do not have control
              over third-party cookies, but you can manage or disable them through your browser
              settings.
            </p>
          </section>

          {/* Managing Preferences */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <Settings className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                Managing Your Cookie Preferences
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
              You can manage or disable cookies through your browser settings. Most browsers allow
              you to refuse, accept, or delete cookies. Please note that disabling cookies may
              impact your experience and restrict access to certain features on our website.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {BROWSER_GUIDES.map((browser) => (
                <div
                  key={browser.name}
                  className="rounded-xl border border-[#e7d8a6]/75 bg-[#f6fbff] p-4"
                >
                  <h3 className="text-sm font-extrabold text-[#04244d]">{browser.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#385b80]">{browser.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Changes to Policy */}
          <section className="royal-gold-pill rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7d8a6]/80 bg-[#eef8ff] text-[#0a68c7]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#04244d] sm:text-2xl">
                Changes to This Cookie Policy
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#385b80] sm:text-base">
              {siteConfig.name} reserves the right to update or modify this Cookie Policy at any
              time. Any changes will be posted on this page. We encourage you to review this policy
              periodically to stay informed about our use of cookies.
            </p>
          </section>

          {/* Contact Us Card */}
          <section className="royal-gold-dark rounded-3xl p-6 text-white sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">Contact Us</h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-sky-100 sm:text-sm">
              If you have any questions or concerns regarding this Cookie Policy, please reach out
              to <strong className="font-bold text-[#f5e29c]">{siteConfig.name}</strong>:
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f5e29c] to-[#d4af37] px-5 text-sm font-extrabold text-[#04244d] shadow-md transition hover:brightness-105"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#7ceeff]" aria-hidden="true" />
                <span className="tabular-nums">{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#f5e29c]/45 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </section>
        </main>

        {/* Mobile sticky bar */}
        <div className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#e7d8a6]/80 bg-white/95 px-4 pt-2.5 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={phoneHref}
              className="royal-gold-pill flex min-h-[44px] items-center justify-center gap-2 rounded-xl text-xs font-bold text-[#04244d]"
            >
              <Phone className="h-4 w-4 text-[#b88f1d]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gradient flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#f3d98b]/45 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#f5e29c]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbSchema(breadcrumbItems)),
          }}
        />
      </div>
    </SmoothScroll>
  );
}