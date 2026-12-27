import { BRAND_CONFIG } from '../data/spaData';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppOfficialIcon } from './Icons';

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(), BRAND_CONFIG.rawPhone);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp resmi HandTouch di ${BRAND_CONFIG.displayPhone}`}
      className="group fixed bottom-[84px] right-4 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_8px_24px_rgba(21,32,28,0.22)] transition-transform duration-200 hover:bg-[#1DA851] hover:scale-[1.04] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15201C] focus-visible:ring-offset-2 md:bottom-7 md:right-7 md:px-4 md:py-3.5"
    >
      <WhatsAppOfficialIcon className="h-7 w-7 shrink-0" />
      <span className="hidden text-sm font-semibold tracking-tight whitespace-nowrap md:inline">
        Chat WhatsApp
      </span>
    </a>
  );
}
