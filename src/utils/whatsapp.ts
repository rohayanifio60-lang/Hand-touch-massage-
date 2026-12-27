import type { TherapistPreference } from '../data/spaData';

export const WHATSAPP_DISPLAY_PHONE = '0818-0942-7819';

export interface BookingFormInput {
  serviceName: string;
  therapistPreference: TherapistPreference;
  customerName: string;
  location: string;
  scheduleTime?: string;
  notes?: string;
}

export interface ValidationErrors {
  serviceName?: string;
  customerName?: string;
  location?: string;
}

/**
 * Normalizes an Indonesian phone number (e.g., 0818-0942-7819 or +62 818...)
 * into international WhatsApp digits format (6281809427819).
 */
export function normalizeIndonesianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) {
    return '';
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return `62${digits}`;
}

/**
 * Builds a clean, polite Indonesian WhatsApp inquiry message without prices.
 */
export function buildGeneralWhatsAppMessage(): string {
  return [
    'Halo HandTouch Massage & Spa,',
    'Saya ingin menanyakan ketersediaan layanan pijat panggilan 24 jam dan informasi selengkapnya.',
    'Terima kasih.',
  ].join('\n');
}

export function buildServiceWhatsAppMessage(
  serviceName: string,
  therapistPreference: TherapistPreference = 'Bebas'
): string {
  const safeService = serviceName.trim() || 'Body Massage';
  return [
    'Halo HandTouch Massage & Spa,',
    `Saya tertarik memesan layanan panggilan: *${safeService}*`,
    `Preferensi terapis: ${therapistPreference}`,
    'Mohon info ketersediaan jadwal dan detail layanan. Terima kasih.',
  ].join('\n');
}

export function buildBookingWhatsAppMessage(input: BookingFormInput): string {
  const lines = [
    'Halo HandTouch Massage & Spa,',
    'Saya ingin memesan layanan pijat panggilan 24 jam:',
    '',
    `• Layanan: ${input.serviceName.trim()}`,
    `• Preferensi Terapis: ${input.therapistPreference}`,
    `• Nama: ${input.customerName.trim()}`,
    `• Alamat / Area: ${input.location.trim()}`,
  ];

  if (input.scheduleTime && input.scheduleTime.trim().length > 0) {
    lines.push(`• Waktu yang Diinginkan: ${input.scheduleTime.trim()}`);
  }

  if (input.notes && input.notes.trim().length > 0) {
    lines.push(`• Catatan: ${input.notes.trim()}`);
  }

  lines.push('', 'Mohon konfirmasi ketersediaan terapis. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_DISPLAY_PHONE
): string {
  const normalizedPhone = normalizeIndonesianPhone(phone);
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${normalizedPhone}?text=${encodedText}`;
}

export function validateBookingForm(input: BookingFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.serviceName || input.serviceName.trim().length < 2) {
    errors.serviceName = 'Pilih salah satu layanan pijat.';
  }

  if (!input.customerName || input.customerName.trim().length < 2) {
    errors.customerName = 'Masukkan nama Anda (minimal 2 karakter).';
  }

  if (!input.location || input.location.trim().length < 4) {
    errors.location = 'Masukkan alamat lengkap atau nama hotel/area Anda.';
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
