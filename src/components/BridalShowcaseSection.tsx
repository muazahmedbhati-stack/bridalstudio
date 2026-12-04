import { STUDIO_CONFIG } from '../config/studioConfig';
import { EditorialImage } from './EditorialImage';

interface BridalShowcaseSectionProps {
  onBookBridalTrial: () => void;
}

export function BridalShowcaseSection({
  onBookBridalTrial,
}: BridalShowcaseSectionProps) {
  const { bridalShowcase } = STUDIO_CONFIG;

  return (
    <section
      id="bridal"
      className="bg-[#111111] text-[#F7F5F0] py-20 sm:py-28 lg:py-36 border-y border-[#C5A467]/20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Column 1: High-Fashion Bridal Photography */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-[2px] border border-[#C5A467]/25 bg-[#191919] aspect-[3/4] lg:aspect-auto lg:min-h-[540px]">
              <EditorialImage
                src={bridalShowcase.image}
                alt={bridalShowcase.imageAlt}
                fallbackLabel={bridalShowcase.eyebrow}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Column 2: Bespoke Consultation Callout & Single Primary CTA */}
          <div className="lg:col-span-4 flex flex-col justify-center lg:px-4">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C5A467]">
              {bridalShowcase.eyebrow}
            </p>

            <h2
              className="mt-4 font-serif font-normal tracking-[-0.02em] text-[#F7F5F0] text-balance"
              style={{
                fontSize: 'clamp(2.1rem, 3.4vw, 3.15rem)',
                lineHeight: 1.08,
              }}
            >
              {bridalShowcase.headline}
            </h2>

            <div
              aria-hidden="true"
              className="my-7 h-[1px] w-16 bg-[#C5A467]/60"
            />

            <p className="text-[15px] leading-[1.75] tracking-[0.01em] text-[#F7F5F0]/78">
              {bridalShowcase.copy}
            </p>

            <div className="mt-9 flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={onBookBridalTrial}
                className="inline-flex h-12 items-center justify-center rounded-[2px] bg-[#C5A467] px-7 text-xs sm:text-[13px] font-semibold tracking-[0.1em] uppercase text-[#111111] whitespace-nowrap transition-colors duration-200 hover:bg-[#D4B67C] cursor-pointer"
              >
                {bridalShowcase.ctaLabel}
              </button>
              <span className="text-xs tracking-[0.04em] text-[#F7F5F0]/55">
                90-minute director-led consultation · {STUDIO_CONFIG.city} Private Suite
              </span>
            </div>
          </div>

          {/* Column 3: Minimalist Architectural Cadence */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t border-[#C5A467]/25 pt-10 lg:border-t-0 lg:border-l lg:pt-2 lg:pl-10">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#F7F5F0]/55">
                The Bridal Protocol
              </p>

              <ol className="mt-8 divide-y divide-[#F7F5F0]/12 border-y border-[#F7F5F0]/12">
                {bridalShowcase.steps.map((step) => (
                  <li key={step.index} className="py-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-lg text-[#C5A467] tabular-nums">
                        {step.index}
                      </span>
                      <h3 className="font-serif text-xl font-medium tracking-[-0.01em] text-[#F7F5F0]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-[1.65] text-[#F7F5F0]/70">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex items-center justify-between pt-2 text-xs tracking-[0.06em] text-[#F7F5F0]/55">
              <span>Limited to 2 brides per day</span>
              <span className="text-[#C5A467] tabular-nums">PKR 45,000 Trial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
