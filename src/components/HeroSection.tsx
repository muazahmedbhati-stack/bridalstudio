import { ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onReserveChair: () => void;
}

export function HeroSection({ onReserveChair }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden bg-[#111111] text-[#F7F5F0]"
    >
      {/* Full-Bleed Architectural Editorial Photograph */}
      <div className="absolute inset-0">
        <EditorialImage
          src={STUDIO_CONFIG.hero.image}
          alt={STUDIO_CONFIG.hero.imageAlt}
          loading="eager"
          fallbackLabel={STUDIO_CONFIG.brandName}
          className="h-full w-full object-cover object-[72%_20%] sm:object-[78%_20%] lg:object-right"
        />
        {/* Measured Contrast Scrim for Effortless Editorial Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/78 to-[#111111]/45 sm:via-[#111111]/68 sm:to-[#111111]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-[#111111]/30 sm:via-transparent sm:to-[#111111]/25"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 items-center px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="max-w-[600px]">
          <p className="mb-5 text-xs font-medium tracking-[0.22em] uppercase text-[#C5A467]">
            {STUDIO_CONFIG.neighborhood} · {STUDIO_CONFIG.city}
          </p>

          <h1
            className="font-serif font-normal tracking-[-0.02em] text-[#F7F5F0] text-balance"
            style={{
              fontSize: 'clamp(2.65rem, 5vw, 4.65rem)',
              lineHeight: 1.04,
            }}
          >
            {STUDIO_CONFIG.hero.headline}
          </h1>

          <p className="mt-6 max-w-[520px] text-base sm:text-[17px] leading-[1.65] tracking-[0.01em] text-[#F7F5F0]/80">
            {STUDIO_CONFIG.hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={onReserveChair}
              className="inline-flex h-12 items-center justify-center rounded-[2px] bg-[#C5A467] px-8 text-[13px] font-semibold tracking-[0.1em] uppercase text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D4B67C] cursor-pointer"
            >
              {STUDIO_CONFIG.hero.primaryCta}
            </button>

            <a
              href="#services"
              className="group inline-flex h-12 items-center gap-2.5 text-[13px] font-medium tracking-[0.08em] uppercase text-[#F7F5F0]/90 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C5A467]"
            >
              <span className="border-b border-[#F7F5F0]/35 pb-0.5 transition-colors group-hover:border-[#C5A467]">
                {STUDIO_CONFIG.hero.secondaryCta}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Architectural Trust Bar */}
      <div className="relative z-10 border-t border-[#F7F5F0]/15 bg-[#111111]/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-[#F7F5F0]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STUDIO_CONFIG.trustBar.map((item) => (
            <div
              key={item.value}
              className="flex items-center justify-between px-5 py-4 sm:flex-col sm:items-start sm:justify-center sm:px-8 sm:py-5 lg:px-12"
            >
              <span className="text-sm font-medium tracking-[0.04em] text-[#F7F5F0] tabular-nums">
                {item.value}
              </span>
              <span className="text-xs text-[#F7F5F0]/60 sm:mt-0.5">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
