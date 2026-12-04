import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateBookingSummary,
  formatDuration,
  formatPKR,
  formatReadableDate,
  validateBookingForm,
} from './booking';

test('formatPKR formats currency cleanly with thousands separators', () => {
  assert.equal(formatPKR(45000), 'PKR 45,000');
  assert.equal(formatPKR(125000), 'PKR 125,000');
  assert.equal(formatPKR(0), 'PKR 0');
});

test('formatDuration converts minutes to concise studio labels', () => {
  assert.equal(formatDuration(45), '45 mins');
  assert.equal(formatDuration(60), '60 mins');
  assert.equal(formatDuration(90), '1 hr 30 mins');
  assert.equal(formatDuration(180), '3 hrs');
});

test('calculateBookingSummary deduplicates IDs and computes totals accurately', () => {
  const summary = calculateBookingSummary([
    'private-bridal-trial',
    'architectural-cut-blowout',
    'private-bridal-trial',
  ]);
  assert.equal(summary.items.length, 2);
  assert.equal(summary.totalPricePKR, 57000);
  assert.equal(summary.totalDurationMins, 165);
  assert.equal(summary.formattedTotalPrice, 'PKR 57,000');
  assert.equal(summary.formattedTotalDuration, '2 hr 45 mins');
});

test('validateBookingForm rejects incomplete submissions and accepts valid forms', () => {
  const emptyResult = validateBookingForm({
    clientName: ' ',
    preferredDate: '',
    preferredTime: '',
    selectedServiceIds: [],
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.services);
  assert.ok(emptyResult.errors.clientName);
  assert.ok(emptyResult.errors.preferredDate);
  assert.ok(emptyResult.errors.preferredTime);

  const validResult = validateBookingForm({
    clientName: 'Amina Tariq',
    preferredDate: '2026-12-18',
    preferredTime: '2:00 PM',
    selectedServiceIds: ['private-bridal-trial'],
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildWhatsAppUrl encodes booking summary into a clean wa.me link', () => {
  const summary = calculateBookingSummary(['private-bridal-trial']);
  const url = buildWhatsAppUrl({
    whatsappNumber: '+92 300 123 4567',
    clientName: 'Amina Tariq',
    preferredDate: '2026-12-18',
    preferredTime: '2:00 PM',
    notes: 'Barat in January',
    summary,
  });

  assert.ok(url.startsWith('https://wa.me/923001234567?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('AURELIA ATELIER (Lahore)'));
  assert.ok(decoded.includes('Client: Amina Tariq'));
  assert.ok(decoded.includes('Private Bridal Trial'));
  assert.ok(decoded.includes('PKR 45,000'));
  assert.ok(decoded.includes('2:00 PM'));
  assert.ok(decoded.includes('Barat in January'));
  assert.ok(decoded.includes(formatReadableDate('2026-12-18')));
});
