import Link from 'next/link';
import { Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

export function CtaBanner({
  title = 'Ready to take charge of your health?',
  subtitle = 'Book your appointment with Manha by Well Care Medical Center LLC today.',
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section-pad lazy-section" aria-label="Book an appointment">
      <div className="container-wide">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent px-5 py-9 text-center text-primary-foreground shadow-xl sm:rounded-3xl sm:px-8 sm:py-12 md:px-12 md:py-16">
          <div className="bg-dots pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl md:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/90 text-pretty sm:mt-4 sm:text-base">
              {subtitle}
            </p>
            <div className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="min-h-[48px] w-full rounded-xl bg-white px-6 font-semibold text-[#21438f] shadow-md transition-transform active:scale-[0.99] hover:bg-white/95 sm:w-auto"
              >
                <Link href="/book" className="flex items-center justify-center gap-2">
                  <Calendar className="h-5 w-5 shrink-0" />
                  <span>Book Appointment</span>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-[48px] w-full rounded-xl border-white/35 bg-white/10 px-6 font-semibold text-white backdrop-blur-xs transition-transform active:scale-[0.99] hover:bg-white/20 hover:text-white sm:w-auto"
              >
                <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2">
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>Call Now</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}