import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  STUDIO_CONFIG,
  type ServiceCategoryId,
  type ServiceItem,
} from '../config/studioConfig';
import { formatPKR } from '../utils/booking';

interface ServiceMenuSectionProps {
  selectedServiceIds: string[];
  onSelectService: (serviceId: string) => void;
  onOpenBooking: () => void;
}

export function ServiceMenuSection({
  selectedServiceIds,
  onSelectService,
  onOpenBooking,
}: ServiceMenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryId>('signature-bridal');

  const currentCategoryMeta = STUDIO_CONFIG.categories.find(
    (cat) => cat.id === activeCategory
  );
  const filteredServices: ServiceItem[] = STUDIO_CONFIG.services.filter(
    (service) => service.category === activeCategory
  );

  return (
    <section
      id="services"
      className="bg-[#F7F5F0] text-[#1A1A1A] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[#1A1A1A]/12">
          <div className="max-w-[560px]">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#7F6332]">
              The Service Ledger
            </p>
            <h2
              className="mt-3 font-serif font-normal tracking-[-0.02em] text-[#1A1A1A] text-balance"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                lineHeight: 1.08,
              }}
            >
              Curated Treatments &amp; Artistry
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-sm text-[#5A5650]">
              {currentCategoryMeta?.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex items-center gap-2 sm:gap-8 overflow-x-auto border-b border-[#1A1A1A]/12 pb-px"
        >
          {STUDIO_CONFIG.categories.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`relative pb-4 pt-2 px-1 text-[13px] sm:text-sm font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#1A1A1A]'
                    : 'text-[#5A5650] hover:text-[#1A1A1A]'
                }`}
              >
                {category.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] transition-opacity duration-200 ${
                    isActive ? 'bg-[#C5A467] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Atelier Ledger Rows */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
          className="divide-y divide-[#1A1A1A]/12 border-b border-[#1A1A1A]/12"
        >
          {filteredServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <div
                key={service.id}
                className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-7 transition-colors duration-200 hover:bg-[#EFECE5]/55 px-2 sm:px-4 -mx-2 sm:-mx-4"
              >
                {/* Left: Title & Crisp 5-Word Description */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[22px] sm:text-[26px] font-medium tracking-[-0.01em] text-[#1A1A1A] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5A5650]">
                    {service.description}
                  </p>
                </div>

                {/* Right: Duration, Transparent PKR Price, Select Control */}
                <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-nowrap sm:justify-end sm:gap-8 shrink-0">
                  <div className="flex items-center gap-3 text-sm tabular-nums">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#5A5650] whitespace-nowrap">
                      {service.durationMins} mins
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#1A1A1A]/25 select-none"
                    >
                      /
                    </span>
                    <span className="min-w-[96px] text-right font-medium text-[#1A1A1A] whitespace-nowrap">
                      {formatPKR(service.pricePKR)}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-label={
                      isSelected
                        ? `Selected ${service.title} — review booking`
                        : `Select ${service.title}`
                    }
                    onClick={() => onSelectService(service.id)}
                    className={`inline-flex h-10 min-w-[112px] items-center justify-center gap-1.5 rounded-[2px] px-4 text-xs font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border border-[#C5A467] bg-[#C5A467]/15 text-[#1A1A1A] hover:bg-[#C5A467]/25'
                        : 'border border-[#1A1A1A]/25 bg-transparent text-[#1A1A1A] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F7F5F0]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7F6332]" aria-hidden="true" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Select</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quiet Selection Bar below ledger when services are chosen */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#5A5650]">
          <p>
            All pricing is transparent in {STUDIO_CONFIG.currency}. Bridal appointments include private suite preparation.
          </p>
          {selectedServiceIds.length > 0 && (
            <button
              type="button"
              onClick={onOpenBooking}
              className="self-start sm:self-auto font-medium tracking-[0.08em] uppercase text-[#1A1A1A] border-b border-[#C5A467] pb-0.5 transition-colors hover:text-[#7F6332] cursor-pointer whitespace-nowrap"
            >
              Review {selectedServiceIds.length}{' '}
              {selectedServiceIds.length === 1 ? 'Selected Service' : 'Selected Services'} →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
