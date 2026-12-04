import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import {
  buildWhatsAppUrl,
  calculateBookingSummary,
  formatPKR,
  formatReadableDate,
  formatWhatsAppMessage,
  getMinBookingDate,
  validateBookingForm,
  type BookingValidationErrors,
} from '../utils/booking';

interface BookingDrawerProps {
  isOpen: boolean;
  selectedServiceIds: string[];
  onClose: () => void;
  onAddService: (serviceId: string) => void;
  onRemoveService: (serviceId: string) => void;
}

const QUICK_ADD_SERVICE_IDS = [
  'private-bridal-trial',
  'signature-barat-bridal',
  'architectural-cut-blowout',
  'biologique-glass-skin-facial',
  'senior-artist-evening-glam',
];

export function BookingDrawer({
  isOpen,
  selectedServiceIds,
  onClose,
  onAddService,
  onRemoveService,
}: BookingDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedUrl, setConfirmedUrl] = useState<string | null>(null);
  const [confirmedMessage, setConfirmedMessage] = useState<string>('');

  const minDate = useMemo(() => getMinBookingDate(), []);
  const summary = useMemo(
    () => calculateBookingSummary(selectedServiceIds),
    [selectedServiceIds]
  );

  const quickAddServices = useMemo(
    () =>
      STUDIO_CONFIG.services.filter(
        (service) =>
          QUICK_ADD_SERVICE_IDS.includes(service.id) &&
          !selectedServiceIds.includes(service.id)
      ),
    [selectedServiceIds]
  );

  // Close on Escape key & prevent background scroll when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Reset confirmation view if user edits selected services
  useEffect(() => {
    setConfirmedUrl(null);
  }, [selectedServiceIds]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateBookingForm({
      clientName,
      preferredDate,
      preferredTime,
      notes,
      selectedServiceIds,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const payload = {
      clientName,
      preferredDate,
      preferredTime,
      notes,
      summary,
    };

    const url = buildWhatsAppUrl(payload);
    const formattedText = formatWhatsAppMessage(payload);
    setConfirmedUrl(url);
    setConfirmedMessage(formattedText);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/65 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-[#F7F5F0] text-[#1A1A1A] border-l border-[#1A1A1A]/15 shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/12 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#7F6332]">
              {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.city}
            </p>
            <h2
              id="booking-drawer-title"
              className="mt-1 font-serif text-2xl font-medium tracking-[-0.01em] text-[#1A1A1A]"
            >
              Reserve Your Appointment
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close appointment drawer"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A1A1A]/15 text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#111111] hover:text-[#F7F5F0] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedUrl ? (
            <div className="space-y-6" data-testid="booking-confirmation">
              <div className="border border-[#C5A467] bg-[#EFECE5]/65 p-5 rounded-[2px]">
                <div className="flex items-center gap-2.5 text-[#7F6332]">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Reservation Ready for WhatsApp
                  </span>
                </div>
                <p className="mt-2 font-serif text-2xl text-[#1A1A1A]">
                  Thank you, {clientName.trim()}.
                </p>
                <p className="mt-1.5 text-sm text-[#5A5650]">
                  Your pre-filled appointment request for{' '}
                  <span className="font-medium text-[#1A1A1A]">
                    {formatReadableDate(preferredDate)} at {preferredTime}
                  </span>{' '}
                  is formatted and ready to send to our studio concierge.
                </p>
              </div>

              <div className="border-y border-[#1A1A1A]/12 py-4">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#5A5650]">
                  Message Preview
                </p>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1A1A1A]/85 bg-[#EFECE5]/70 p-4 rounded-[2px] border border-[#1A1A1A]/10">
                  {confirmedMessage}
                </pre>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={confirmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-[#111111] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#F7F5F0] transition-colors hover:bg-[#C5A467] hover:text-[#111111]"
                >
                  <span>Open WhatsApp to Send</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setConfirmedUrl(null)}
                  className="inline-flex h-10 w-full items-center justify-center rounded-[2px] border border-[#1A1A1A]/20 px-4 text-xs font-medium tracking-[0.1em] uppercase text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] cursor-pointer"
                >
                  Edit Appointment Details
                </button>
              </div>
            </div>
          ) : (
            <form
              id="whatsapp-booking-form"
              onSubmit={handleSubmit}
              noValidate
              className="space-y-7"
            >
              {/* Section 1: Selected Services */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5A5650]">
                    Selected Services ({summary.items.length})
                  </h3>
                  {summary.items.length > 0 && (
                    <span className="text-xs text-[#5A5650] tabular-nums">
                      Est. {summary.formattedTotalDuration}
                    </span>
                  )}
                </div>

                {summary.items.length === 0 ? (
                  <div className="mt-3 rounded-[2px] border border-[#1A1A1A]/15 bg-[#EFECE5]/50 p-4">
                    <p className="text-sm text-[#5A5650]">
                      No services selected yet. Choose a signature service below or explore the full menu.
                    </p>
                    <div className="mt-3 divide-y divide-[#1A1A1A]/10">
                      {quickAddServices.slice(0, 4).map((service) => (
                        <div
                          key={service.id}
                          className="flex items-center justify-between gap-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#1A1A1A] truncate">
                              {service.title}
                            </p>
                            <p className="text-xs text-[#5A5650] tabular-nums">
                              {service.durationMins} mins · {formatPKR(service.pricePKR)}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Add ${service.title}`}
                            onClick={() => {
                              onAddService(service.id);
                              setErrors((prev) => ({ ...prev, services: undefined }));
                            }}
                            className="inline-flex h-8 items-center gap-1 rounded-[2px] border border-[#1A1A1A]/25 px-2.5 text-[11px] font-medium tracking-[0.08em] uppercase text-[#1A1A1A] transition-colors hover:bg-[#111111] hover:text-[#F7F5F0] cursor-pointer shrink-0"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 border-y border-[#1A1A1A]/12 divide-y divide-[#1A1A1A]/10">
                    {summary.items.map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-lg font-medium text-[#1A1A1A] leading-snug">
                            {service.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5A5650] tabular-nums">
                            {service.durationMins} mins · {formatPKR(service.pricePKR)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${service.title}`}
                          onClick={() => onRemoveService(service.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] text-[#5A5650] transition-colors hover:bg-[#1A1A1A]/8 hover:text-[#1A1A1A] cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}

                    <div className="flex items-center justify-between py-3.5 bg-[#EFECE5]/45 px-2 -mx-2">
                      <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#5A5650]">
                        Estimated Total
                      </span>
                      <span className="text-base font-semibold text-[#1A1A1A] tabular-nums">
                        {summary.formattedTotalPrice}
                      </span>
                    </div>
                  </div>
                )}

                {summary.items.length > 0 && (
                  <div className="mt-2.5 flex justify-end">
                    <a
                      href="#services"
                      onClick={onClose}
                      className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#7F6332] hover:text-[#1A1A1A] transition-colors"
                    >
                      + Add another service
                    </a>
                  </div>
                )}

                {errors.services && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#9B2C2C]">
                    {errors.services}
                  </p>
                )}
              </div>

              {/* Section 2: Preferred Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#5A5650]"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  min={minDate}
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                  }}
                  className="mt-2 block h-11 w-full rounded-[2px] border border-[#1A1A1A]/20 bg-white px-3.5 text-sm text-[#1A1A1A] transition-colors focus:border-[#C5A467] focus:outline-none"
                />
                {errors.preferredDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              {/* Section 3: Preferred Time Slot */}
              <fieldset>
                <legend className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5A5650]">
                  Preferred Time Slot
                </legend>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {STUDIO_CONFIG.timeSlots.map((slot) => {
                    const active = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setPreferredTime(slot);
                          setErrors((prev) => ({ ...prev, preferredTime: undefined }));
                        }}
                        className={`h-10 rounded-[2px] border text-xs font-medium tabular-nums transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#C5A467] bg-[#111111] text-[#F7F5F0]'
                            : 'border-[#1A1A1A]/18 bg-white text-[#1A1A1A] hover:border-[#1A1A1A]/50'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {errors.preferredTime && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                    {errors.preferredTime}
                  </p>
                )}
              </fieldset>

              {/* Section 4: Client Name & Optional Note */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#5A5650]"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="client-name"
                    name="clientName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Amina Tariq"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      setErrors((prev) => ({ ...prev, clientName: undefined }));
                    }}
                    className="mt-2 block h-11 w-full rounded-[2px] border border-[#1A1A1A]/20 bg-white px-3.5 text-sm text-[#1A1A1A] placeholder:text-[#5A5650]/55 transition-colors focus:border-[#C5A467] focus:outline-none"
                  />
                  {errors.clientName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B2C2C]">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#5A5650]"
                  >
                    Private Note (Optional)
                  </label>
                  <input
                    id="client-notes"
                    name="notes"
                    type="text"
                    placeholder="Event date, stylist preference, or bridal dress color"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 block h-11 w-full rounded-[2px] border border-[#1A1A1A]/20 bg-white px-3.5 text-sm text-[#1A1A1A] placeholder:text-[#5A5650]/55 transition-colors focus:border-[#C5A467] focus:outline-none"
                  />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer CTA */}
        {!confirmedUrl && (
          <div className="border-t border-[#1A1A1A]/12 bg-[#F7F5F0] px-6 py-5">
            <button
              type="submit"
              form="whatsapp-booking-form"
              className="inline-flex h-12 w-full items-center justify-center rounded-[2px] bg-[#C5A467] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#111111] transition-colors duration-200 hover:bg-[#B29154] cursor-pointer"
            >
              Confirm via WhatsApp
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#5A5650]">
              Instant concierge confirmation · No prepayment required to inquire
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
