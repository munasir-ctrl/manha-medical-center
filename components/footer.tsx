import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  Send,
  Calendar,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { departments } from '@/lib/departments';
import { doctors } from '@/lib/doctors';
import { healthPackages } from '@/lib/content';
import { Button } from '@/components/ui/button';

export function Footer() {
  const year = new Date().getFullYear();

  const whatsappMessage = encodeURIComponent(
    `Hello ${siteConfig.name}, I would like to book an appointment. Please guide me through the available slots.`
  );
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${whatsappMessage}`;

  return (
    <footer className="lazy-section mt-12 sm:mt-20 border-t border-border bg-muted/30 pb-24 md:pb-0">
      {/* CTA banner */}
      <div className="border-b border-border">
        <div className="container-wide flex flex-col items-center justify-between gap-5 py-9 text-center sm:py-12 md:flex-row md:text-left">
          <div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl text-balance">
              Ready to take charge of your health?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-muted-foreground">
              Book your appointment with Manha Medical Center today.
            </p>
          </div>
          <div className="grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:gap-3">
            <Button asChild size="lg" className="min-h-[46px] w-full sm:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <span>Book Now</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-h-[46px] w-full sm:w-auto">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                <span>Call Now</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-wide grid grid-cols-2 gap-x-6 gap-y-9 py-11 sm:py-16 md:grid-cols-3 lg:grid-cols-6">
        {/* Brand column */}
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="relative flex h-[42px] w-[155px] items-center" aria-label={`${siteConfig.name} home`}>
            <Image
              src="/Logo.png"
              alt="Manha Medical Center Logo"
              fill
              sizes="155px"
              className="object-contain object-left"
            />
          </Link>
          <p className="mt-3.5 max-w-xs text-sm text-muted-foreground leading-relaxed">
            {siteConfig.tagline} A multidisciplinary medical center serving families in Sharjah and across the UAE.
          </p>
          <div className="mt-5 space-y-2.5 text-sm">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex min-h-[36px] items-center gap-2.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex min-h-[36px] items-center gap-2.5 break-all text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span>{siteConfig.email}</span>
            </a>
            <p className="flex items-start gap-2.5 text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
              </span>
            </p>
            <div className="flex items-start gap-2.5 text-muted-foreground">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div className="space-y-0.5">
                {siteConfig.hours.map((h) => (
                  <div key={h.day}>
                    <span className="font-medium text-foreground">{h.day}:</span> {h.time}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {[
              { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
              { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
              { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
              { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
              { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors active:scale-95 hover:bg-primary hover:text-primary-foreground"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}

            <a
              href="https://www.doctify.com/en-ae/practice/manha-medical-center"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Doctify"
              className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-muted px-3.5 text-xs font-medium text-muted-foreground transition-colors active:scale-95 hover:bg-primary hover:text-primary-foreground"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
              </svg>
              <span>Doctify</span>
            </a>
          </div>
        </div>

        {/* Departments */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
            Departments
          </h3>
          <ul className="mt-3.5 space-y-1.5 sm:mt-4 sm:space-y-2">
            {departments.slice(0, 6).map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/departments/${d.slug}`}
                  className="inline-flex min-h-[32px] items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {d.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Doctors */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
            Doctors
          </h3>
          <ul className="mt-3.5 space-y-1.5 sm:mt-4 sm:space-y-2">
            {doctors.slice(0, 6).map((doc) => (
              <li key={doc.slug}>
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="inline-flex min-h-[32px] items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {doc.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Packages */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
            Packages
          </h3>
          <ul className="mt-3.5 space-y-1.5 sm:mt-4 sm:space-y-2">
            {healthPackages.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link
                  href="/health-packages"
                  className="inline-flex min-h-[32px] items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/health-packages"
                className="inline-flex min-h-[32px] items-center text-sm font-medium text-primary hover:underline"
              >
                View All Packages →
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
            Resources
          </h3>
          <ul className="mt-3.5 space-y-1.5 sm:mt-4 sm:space-y-2">
            {[
              { title: 'Health Blog', href: '/blog' },
              { title: 'Insurance', href: '/insurance' },
              { title: 'FAQs', href: '/faqs' },
              { title: 'Careers', href: '/career' },
              { title: 'Privacy Policy', href: '/privacy-policy' },
              { title: 'Terms', href: '/terms' },
              { title: 'Cookie Policy', href: '/cookie-policy' },
              { title: 'Sitemap', href: '/sitemap.xml' },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[32px] items-center text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-border">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-7 text-center sm:py-8 md:flex-row md:text-left">
          <div>
            <h3 className="font-semibold">Stay informed about your health</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Get health tips and updates from our specialists.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="focus-ring min-h-[44px] min-w-0 flex-1 rounded-lg border border-input bg-background px-3.5 py-2 text-base sm:text-sm outline-none"
            />
            <Button type="submit" className="min-h-[44px] shrink-0 gap-1.5 px-4">
              <Send className="h-4 w-4" />
              <span>Subscribe</span>
            </Button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border/60 py-5 sm:py-6">
        <div className="container-wide flex flex-col items-center justify-between gap-1.5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.address.area}, {siteConfig.address.city}, {siteConfig.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}