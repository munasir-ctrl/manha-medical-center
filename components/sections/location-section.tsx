'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Car } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { Button } from '@/components/ui/button';

export function LocationSection() {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIza&query=${siteConfig.geo.lat},${siteConfig.geo.lng}`;

  return (
    <section className="section-pad lazy-section" aria-label="Our location">
      <div className="container-wide">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
              Visit Us
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-balance sm:mt-2 sm:text-3xl md:text-4xl">
              Find us in the heart of Sharjah
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-4 sm:text-base">
              Conveniently located in Muwaileh Commercial with free parking and easy access from
              Sheikh Mohammed bin Zayed Road.
            </p>

            <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground sm:text-base">
                    {siteConfig.address.street}
                  </div>
                  <div className="text-xs text-muted-foreground sm:text-sm">
                    {siteConfig.address.city}, {siteConfig.address.country}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="space-y-0.5">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="block text-sm font-medium text-foreground transition-colors hover:text-primary sm:text-base"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${siteConfig.emergency.replace(/\s+/g, '')}`}
                    className="block text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                  >
                    Emergency: {siteConfig.emergency}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="space-y-0.5">
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="text-xs sm:text-sm">
                      <span className="font-medium text-foreground">{h.day}:</span>{' '}
                      <span className="text-muted-foreground">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/60 p-3.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="text-xs text-muted-foreground sm:text-sm">
                  Free on-site parking available for all patients
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <Button asChild className="min-h-[48px] w-full rounded-xl active:scale-[0.99] sm:w-auto sm:px-6">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span>Get Directions</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="min-h-[48px] w-full rounded-xl active:scale-[0.99] sm:w-auto sm:px-6"
              >
                <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Call Us</span>
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="shadow-card relative overflow-hidden rounded-2xl border border-border sm:rounded-3xl"
          >
            <iframe
              title="Manha by Well Care Medical Center LLC location map"
              src={mapUrl}
              className="h-[260px] w-full sm:h-[360px] lg:h-[500px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}