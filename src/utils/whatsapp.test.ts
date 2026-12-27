import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingWhatsAppMessage,
  buildGeneralWhatsAppMessage,
  buildServiceWhatsAppMessage,
  buildWhatsAppUrl,
  hasValidationErrors,
  normalizeIndonesianPhone,
  validateBookingForm,
} from './whatsapp';

test('normalizeIndonesianPhone converts local 08 format to international 62 format', () => {
  assert.equal(normalizeIndonesianPhone('0818-0942-7819'), '6281809427819');
  assert.equal(normalizeIndonesianPhone('+62 818 0942 7819'), '6281809427819');
  assert.equal(normalizeIndonesianPhone('6281809427819'), '6281809427819');
  assert.equal(normalizeIndonesianPhone(''), '');
});

test('buildServiceWhatsAppMessage contains service name, therapist preference, and no prices', () => {
  const msg = buildServiceWhatsAppMessage('Massage Lulur', 'Terapis Wanita');
  assert.ok(msg.includes('Massage Lulur'));
  assert.ok(msg.includes('Terapis Wanita'));
  assert.ok(!msg.includes('Rp'));
});

test('buildGeneralWhatsAppMessage mentions 24 jam and HandTouch', () => {
  const msg = buildGeneralWhatsAppMessage();
  assert.ok(msg.includes('HandTouch Massage & Spa'));
  assert.ok(msg.includes('24 jam'));
});

test('buildWhatsAppUrl encodes text properly for official wa.me link', () => {
  const url = buildWhatsAppUrl('Halo HandTouch & Spa!', '0818-0942-7819');
  assert.equal(
    url,
    'https://wa.me/6281809427819?text=Halo%20HandTouch%20%26%20Spa!'
  );
});

test('validateBookingForm catches missing required fields and passes valid input', () => {
  const invalidErrors = validateBookingForm({
    serviceName: '',
    therapistPreference: 'Bebas',
    customerName: 'A',
    location: 'Jl',
  });
  assert.equal(hasValidationErrors(invalidErrors), true);
  assert.ok(invalidErrors.serviceName);
  assert.ok(invalidErrors.customerName);
  assert.ok(invalidErrors.location);

  const validErrors = validateBookingForm({
    serviceName: 'Deep Tissue Massage',
    therapistPreference: 'Terapis Pria',
    customerName: 'Budi Santoso',
    location: 'Hotel Sudirman Jakarta',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildBookingWhatsAppMessage includes optional schedule and notes when provided', () => {
  const msg = buildBookingWhatsAppMessage({
    serviceName: 'Swedish Massage',
    therapistPreference: 'Terapis Wanita',
    customerName: 'Siti',
    location: 'Apartemen Senayan',
    scheduleTime: 'Jam 22.00',
    notes: 'Tekanan lembut',
  });
  assert.ok(msg.includes('Swedish Massage'));
  assert.ok(msg.includes('Terapis Wanita'));
  assert.ok(msg.includes('Siti'));
  assert.ok(msg.includes('Apartemen Senayan'));
  assert.ok(msg.includes('Jam 22.00'));
  assert.ok(msg.includes('Tekanan lembut'));
});
