import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  SPA_SERVICES,
  type TherapistPreference,
} from '../data/spaData';
import {
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
  hasValidationErrors,
  validateBookingForm,
  type ValidationErrors,
} from '../utils/whatsapp';
import { WhatsAppOfficialIcon } from './Icons';

interface BookingSheetProps {
  isOpen: boolean;
  initialServiceName?: string;
  onClose: () => void;
}

const THERAPIST_CHOICES: TherapistPreference[] = [
  'Bebas',
  'Terapis Wanita',
  'Terapis Pria',
];

export function BookingSheet({
  isOpen,
  initialServiceName,
  onClose,
}: BookingSheetProps) {
  const [serviceName, setServiceName] = useState(
    initialServiceName || SPA_SERVICES[0].name
  );
  const [therapistPreference, setTherapistPreference] =
    useState<TherapistPreference>('Bebas');
  const [customerName, setCustomerName] = useState('');
  const [location, setLocation] = useState('');
  const [scheduleTime, setScheduleTime] = useState('Secepatnya (Hari Ini)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [previewMessage, setPreviewMessage] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      if (initialServiceName) {
        setServiceName(initialServiceName);
      }
      setErrors({});
      setReadyUrl(null);
    }
  }, [isOpen, initialServiceName]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formInput = {
      serviceName,
      therapistPreference,
      customerName,
      location,
      scheduleTime,
      notes,
    };

    const nextErrors = validateBookingForm(formInput);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setReadyUrl(null);
      return;
    }

    const message = buildBookingWhatsAppMessage(formInput);
    setPreviewMessage(message);
    setReadyUrl(buildWhatsAppUrl(message, BRAND_CONFIG.rawPhone));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#15201C]/60 backdrop-blur-[2px] md:items-center md:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-sheet-title"
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl"
      >
        <div className="flex justify-center pt-3 md:hidden">
          <div className="h-1 w-10 rounded-full bg-[#D4D6CE]" aria-hidden="true" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#E3E4DE] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#1B4D3E]">
              Khusus Panggilan · Buka 24 Jam
            </p>
            <h2
              id="booking-sheet-title"
              className="font-display mt-0.5 text-3xl font-semibold leading-tight text-[#15201C]"
            >
              Pesan via WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pemesanan"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#E3E4DE] text-[#15201C] transition-colors hover:bg-[#F7F7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {!readyUrl ? (
            <form id="whatsapp-booking-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-1.5 block text-sm font-semibold text-[#15201C]"
                >
                  Pilih Layanan
                </label>
                <select
                  id="booking-service"
                  value={serviceName}
                  onChange={(e) => {
                    setServiceName(e.target.value);
                    setErrors((prev) => ({ ...prev, serviceName: undefined }));
                  }}
                  className="min-h-[46px] w-full rounded-xl border border-[#D4D6CE] bg-white px-3.5 py-2.5 text-sm text-[#15201C] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                >
                  {SPA_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.name}>
                      {svc.number}. {svc.name}
                    </option>
                  ))}
                </select>
                {errors.serviceName && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.serviceName}</p>
                )}
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#15201C]">
                  Preferensi Terapis
                </span>
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F7F7F5] p-1">
                  {THERAPIST_CHOICES.map((choice) => {
                    const isActive = therapistPreference === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setTherapistPreference(choice)}
                        className={`min-h-[42px] rounded-lg px-2 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#15201C] shadow-sm'
                            : 'text-[#5A6560] hover:text-[#15201C]'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-sm font-semibold text-[#15201C]"
                >
                  Nama Anda
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setErrors((prev) => ({ ...prev, customerName: undefined }));
                  }}
                  placeholder="Contoh: Budi Santoso"
                  autoComplete="name"
                  className="min-h-[46px] w-full rounded-xl border border-[#D4D6CE] bg-white px-3.5 py-2.5 text-sm text-[#15201C] placeholder:text-[#8A948F] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-location"
                  className="mb-1.5 block text-sm font-semibold text-[#15201C]"
                >
                  Alamat / Hotel / Area Panggilan
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setErrors((prev) => ({ ...prev, location: undefined }));
                  }}
                  placeholder="Contoh: Hotel / Apartemen / Jalan & Kecamatan"
                  autoComplete="street-address"
                  className="min-h-[46px] w-full rounded-xl border border-[#D4D6CE] bg-white px-3.5 py-2.5 text-sm text-[#15201C] placeholder:text-[#8A948F] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                />
                {errors.location && (
                  <p className="mt-1 text-xs font-medium text-red-700">{errors.location}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-time"
                    className="mb-1.5 block text-sm font-semibold text-[#15201C]"
                  >
                    Waktu Panggilan
                  </label>
                  <input
                    id="booking-time"
                    type="text"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    placeholder="Contoh: Malam ini jam 21.00"
                    className="min-h-[46px] w-full rounded-xl border border-[#D4D6CE] bg-white px-3.5 py-2.5 text-sm text-[#15201C] placeholder:text-[#8A948F] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-sm font-semibold text-[#15201C]"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Fokus pegal bahu / tekanan"
                    className="min-h-[46px] w-full rounded-xl border border-[#D4D6CE] bg-white px-3.5 py-2.5 text-sm text-[#15201C] placeholder:text-[#8A948F] focus:border-[#1B4D3E] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]/20"
                  />
                </div>
              </div>

              <p className="pt-1 text-xs leading-relaxed text-[#5A6560]">
                Informasi jadwal dan biaya disampaikan langsung oleh admin resmi kami di nomor{' '}
                <span className="font-semibold text-[#15201C] tabular-nums">
                  {BRAND_CONFIG.displayPhone}
                </span>
                .
              </p>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#1B4D3E]/25 bg-[#1B4D3E]/6 p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B4D3E] text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#15201C]">
                    Format pesan WhatsApp siap dikirim
                  </p>
                  <p className="text-xs text-[#5A6560]">
                    Tekan tombol di bawah untuk langsung membuka aplikasi WhatsApp menuju{' '}
                    <span className="font-semibold tabular-nums">{BRAND_CONFIG.displayPhone}</span>.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-[#E3E4DE] bg-[#F7F7F5] p-4 font-sans text-sm leading-relaxed text-[#15201C]">
                {previewMessage}
              </pre>

              <button
                type="button"
                onClick={() => setReadyUrl(null)}
                className="text-sm font-medium text-[#1B4D3E] underline underline-offset-4 hover:text-[#143A2F] cursor-pointer"
              >
                Ubah data pesanan
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-[#E3E4DE] bg-[#F7F7F5] px-6 py-4 pb-safe">
          {!readyUrl ? (
            <button
              type="submit"
              form="whatsapp-booking-form"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B4D3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143A2F] active:scale-[0.99] cursor-pointer"
            >
              <WhatsAppOfficialIcon className="h-5 w-5 shrink-0" />
              <span>Siapkan Pesan WhatsApp</span>
            </button>
          ) : (
            <a
              href={readyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1DA851] active:scale-[0.99]"
            >
              <WhatsAppOfficialIcon className="h-5 w-5 shrink-0" />
              <span>Kirim ke WhatsApp Sekarang</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
