import { STUDIO_CONFIG, type ServiceItem } from '../config/studioConfig';

export interface BookingSummary {
  items: ServiceItem[];
  totalPricePKR: number;
  totalDurationMins: number;
  formattedTotalPrice: string;
  formattedTotalDuration: string;
}

export interface BookingFormInput {
  clientName: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  selectedServiceIds: string[];
}

export interface BookingValidationErrors {
  services?: string;
  clientName?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: BookingValidationErrors;
}

export function formatPKR(amount: number, currency: string = STUDIO_CONFIG.currency): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${currency} ${safeAmount.toLocaleString('en-US')}`;
}

export function formatDuration(mins: number): string {
  const safeMins = Number.isFinite(mins) ? Math.max(0, Math.round(mins)) : 0;
  if (safeMins === 0) return '0 mins';
  if (safeMins < 60) return `${safeMins} mins`;
  const hours = Math.floor(safeMins / 60);
  const remainder = safeMins % 60;
  if (remainder === 0) {
    return hours === 1 ? '60 mins' : `${hours} hrs`;
  }
  return `${hours} hr ${remainder} mins`;
}

export function calculateBookingSummary(
  selectedIds: string[],
  catalog: readonly ServiceItem[] = STUDIO_CONFIG.services
): BookingSummary {
  const uniqueIds = Array.from(new Set(selectedIds));
  const catalogMap = new Map(catalog.map((service) => [service.id, service]));
  const items: ServiceItem[] = [];

  for (const id of uniqueIds) {
    const found = catalogMap.get(id);
    if (found) {
      items.push(found);
    }
  }

  const totalPricePKR = items.reduce((sum, item) => sum + item.pricePKR, 0);
  const totalDurationMins = items.reduce((sum, item) => sum + item.durationMins, 0);

  return {
    items,
    totalPricePKR,
    totalDurationMins,
    formattedTotalPrice: formatPKR(totalPricePKR),
    formattedTotalDuration: formatDuration(totalDurationMins),
  };
}

export function validateBookingForm(input: BookingFormInput): BookingValidationResult {
  const errors: BookingValidationErrors = {};

  if (input.selectedServiceIds.length === 0) {
    errors.services = 'Please select at least one service to reserve.';
  }

  const trimmedName = input.clientName.trim();
  if (trimmedName.length < 2) {
    errors.clientName = 'Please enter your full name.';
  }

  if (!input.preferredDate || !/^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    errors.preferredDate = 'Please choose a preferred appointment date.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred time slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatReadableDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatWhatsAppMessage(params: {
  brandName?: string;
  city?: string;
  clientName: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  summary: BookingSummary;
}): string {
  const brand = params.brandName ?? STUDIO_CONFIG.brandName;
  const city = params.city ?? STUDIO_CONFIG.city;
  const serviceLines = params.summary.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.durationMins} mins) — ${formatPKR(item.pricePKR)}`
    )
    .join('\n');

  const lines = [
    `Hello ${brand} (${city}),`,
    '',
    'I would like to request an appointment:',
    `Client: ${params.clientName.trim()}`,
    `Preferred Date: ${formatReadableDate(params.preferredDate)}`,
    `Preferred Time: ${params.preferredTime}`,
    '',
    'Selected Services:',
    serviceLines,
    '',
    `Estimated Duration: ${params.summary.formattedTotalDuration}`,
    `Estimated Total: ${params.summary.formattedTotalPrice}`,
  ];

  if (params.notes && params.notes.trim().length > 0) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }

  lines.push('', 'Kindly confirm availability.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(params: {
  whatsappNumber?: string;
  brandName?: string;
  city?: string;
  clientName: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  summary: BookingSummary;
}): string {
  const digitsOnly = (params.whatsappNumber ?? STUDIO_CONFIG.whatsappNumber).replace(/[^\d]/g, '');
  const message = formatWhatsAppMessage(params);
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function getMinBookingDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
