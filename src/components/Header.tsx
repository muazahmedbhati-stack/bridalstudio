import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface HeaderProps {
  selectedCount: number;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#bridal', label: 'Bridal' },
  { href: '#gallery', label: 'Gallery' },
] as const;

export function Header({ selectedCount, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#1A1A1A]/12">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-[26px] font-medium tracking-[0.16em] sm:tracking-[0.22em] text-[#1A1A1A] whitespace-nowrap shrink-0 transition-colors hover:text-[#7F6332]"
        >
          {STUDIO_CONFIG.brandWordmark}
        </a>

        {/* Zone 2: 3 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13px] font-medium tracking-[0.12em] uppercase text-[#1A1A1A]/80 whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#1A1A1A] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A467] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Rectangular CTA (+ Mobile Menu Toggle on small viewports) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-10 sm:h-11 items-center justify-center rounded-[2px] bg-[#111111] px-3 sm:px-6 text-[11px] sm:text-[13px] font-medium tracking-[0.04em] sm:tracking-[0.08em] text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C5A467] hover:text-[#111111] cursor-pointer"
          >
            {selectedCount > 0
              ? `Book Appointment (${selectedCount})`
              : 'Book Appointment'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1A1A]/15 text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]/40 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Dropdown Sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F7F5F0] border-b border-[#1A1A1A]/12 px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#1A1A1A]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-sm font-medium tracking-[0.12em] uppercase text-[#1A1A1A] transition-colors hover:text-[#7F6332]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
