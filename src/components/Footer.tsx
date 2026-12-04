import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface FooterProps {
  onBridalInquiry: () => void;
}

export function Footer({ onBridalInquiry }: FooterProps) {
  const directWhatsAppUrl = `https://wa.me/${STUDIO_CONFIG.whatsappNumber.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
    `Hello ${STUDIO_CONFIG.brandName} (${STUDIO_CONFIG.city}), I would like to speak with the booking concierge.`
  )}`;

  return (
    <footer className="bg-[#111111] text-[#F7F5F0] border-t border-[#F7F5F0]/15">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Col 1: Brand Wordmark + 1-line Manifesto */}
          <div>
            <a
              href="#top"
              className="font-serif text-2xl font-medium tracking-[0.2em] text-[#F7F5F0]"
            >
              {STUDIO_CONFIG.brandName}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#F7F5F0]/65">
              {STUDIO_CONFIG.manifesto}
            </p>
          </div>

          {/* Col 2: Studio Hours */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A467]">
              Studio Hours
            </h3>
            <div className="mt-4 space-y-2 text-sm text-[#F7F5F0]/80">
              <p>{STUDIO_CONFIG.hoursPrimary}</p>
              <p className="text-[#F7F5F0]/55">{STUDIO_CONFIG.hoursSecondary}</p>
            </div>
          </div>

          {/* Col 3: Location & Direct Click-to-Call / Google Maps */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A467]">
              Location
            </h3>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-[#F7F5F0]/80">
              <p>{STUDIO_CONFIG.address}</p>
              <div className="flex flex-col items-start gap-2 pt-1">
                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="text-[#F7F5F0] tabular-nums transition-colors hover:text-[#C5A467]"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
                <a
                  href={STUDIO_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.1em] uppercase text-[#F7F5F0]/70 transition-colors hover:text-[#C5A467]"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </address>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#C5A467]">
              Concierge
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F7F5F0]/80 transition-colors hover:text-[#C5A467]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F7F5F0]/80 transition-colors hover:text-[#C5A467]"
                >
                  <span>WhatsApp Direct</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBridalInquiry}
                  className="text-[#F7F5F0]/80 transition-colors hover:text-[#C5A467] cursor-pointer"
                >
                  Bridal Inquiries
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#F7F5F0]/12 pt-8 text-xs text-[#F7F5F0]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            {STUDIO_CONFIG.neighborhood} · {STUDIO_CONFIG.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
