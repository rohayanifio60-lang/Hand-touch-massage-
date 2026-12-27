import { useEffect, useState } from 'react';
import { Check, Flower2, X } from 'lucide-react';
import {
  BRAND_CONFIG,
  type SpaService,
  type TherapistPreference,
} from '../data/spaData';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppOfficialIcon } from './Icons';

interface ServiceModalProps {
  service: SpaService | null;
  onClose: () => void;
}

const THERAPIST_OPTIONS: TherapistPreference[] = ['Bebas', 'Terapis Wanita', 'Terapis Pria'];

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const [preference, setPreference] = useState<TherapistPreference>('Bebas');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setPreference('Bebas');
    setImgFailed(false);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = buildWhatsAppUrl(
    buildServiceWhatsAppMessage(service.name, preference),
    BRAND_CONFIG.rawPhone
  );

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
        aria-labelledby="service-modal-title"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:rounded-2xl"
      >
        {/* Mobile drag handle indicator */}
        <div className="flex justify-center pt-3 md:hidden">
          <div className="h-1 w-10 rounded-full bg-[#D4D6CE]" aria-hidden="true" />
        </div>

        {/* Sticky top header inside modal */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E3E4DE] px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs text-[#5A6560]">
              <span className="font-semibold text-[#1B4D3E] tabular-nums">{service.number}.</span>
              <span aria-hidden="true"> · </span>
              <span>{service.focusArea}</span>
              <span aria-hidden="true"> · </span>
              <span>{service.pressureLevel}</span>
            </p>
            <h2
              id="service-modal-title"
              className="font-display mt-1 text-3xl font-semibold leading-tight text-[#15201C]"
            >
              {service.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail ${service.name}`}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#E3E4DE] text-[#15201C] transition-colors hover:bg-[#F7F7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#15201C]">
            {!imgFailed ? (
              <img
                src={service.image}
                alt={service.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#ECECE6]">
                <Flower2 className="h-10 w-10 text-[#ECECE6]/70" strokeWidth={1.25} />
                <span className="font-display text-2xl">{service.name}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-base font-medium text-[#15201C]">{service.tagline}</p>
            <p className="text-sm leading-relaxed text-[#5A6560]">{service.fullDescription}</p>
          </div>

          <div className="space-y-3 border-t border-[#E3E4DE] pt-5">
            <h3 className="text-sm font-semibold text-[#15201C]">Manfaat Utama</h3>
            <ul className="space-y-2.5">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#5A6560]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D3E]" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 border-t border-[#E3E4DE] pt-5">
            <h3 className="text-sm font-semibold text-[#15201C]">Tahapan Sesi Panggilan</h3>
            <ol className="space-y-2.5">
              {service.ritualSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-[#5A6560]">
                  <span className="font-semibold text-[#1B4D3E] tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive therapist gender preference selector */}
          <div className="space-y-3 border-t border-[#E3E4DE] pt-5">
            <h3 className="text-sm font-semibold text-[#15201C]">Pilih Preferensi Terapis</h3>
            <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F7F7F5] p-1">
              {THERAPIST_OPTIONS.map((option) => {
                const selected = preference === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPreference(option)}
                    className={`min-h-[42px] rounded-lg px-2 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm cursor-pointer ${
                      selected
                        ? 'bg-white text-[#15201C] shadow-sm'
                        : 'text-[#5A6560] hover:text-[#15201C]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#5A6560]">
              Informasi biaya dan ketersediaan jadwal diberikan langsung oleh admin melalui WhatsApp resmi.
            </p>
          </div>
        </div>

        {/* Sticky footer CTA */}
        <div className="border-t border-[#E3E4DE] bg-[#F7F7F5] px-6 py-4 pb-safe">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1B4D3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143A2F] active:scale-[0.99]"
          >
            <WhatsAppOfficialIcon className="h-5 w-5 shrink-0" />
            <span>Pesan {service.name} via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
