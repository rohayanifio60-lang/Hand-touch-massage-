import { useState } from 'react';
import { ArrowUpRight, Flower2 } from 'lucide-react';
import { BRAND_CONFIG, type SpaService } from '../data/spaData';
import { buildServiceWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppOfficialIcon } from './Icons';

interface ServiceCardProps {
  service: SpaService;
  onSelectDetail: (service: SpaService) => void;
  featuredLayout?: boolean;
}

export function ServiceCard({
  service,
  onSelectDetail,
  featuredLayout = false,
}: ServiceCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const directWaUrl = buildWhatsAppUrl(
    buildServiceWhatsAppMessage(service.name, 'Bebas'),
    BRAND_CONFIG.rawPhone
  );

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E3E4DE] bg-white transition-colors duration-200 hover:border-[#1B4D3E]/45 ${
        featuredLayout ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch' : ''
      }`}
    >
      {/* Image area with Zero-Broken-Image fallback */}
      <div
        className={`relative overflow-hidden bg-[#15201C] ${
          featuredLayout
            ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[360px] lg:max-h-[420px]'
            : 'aspect-[4/3]'
        }`}
      >
        {!imgFailed ? (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading={service.featured ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1B4D3E] to-[#15201C] p-6 text-center text-[#ECECE6]">
            <Flower2 className="h-10 w-10 text-[#ECECE6]/70" strokeWidth={1.25} />
            <span className="font-display text-2xl font-medium">{service.name}</span>
          </div>
        )}
      </div>

      {/* Content area — zero prices displayed */}
      <div
        className={`flex flex-1 flex-col justify-between gap-6 p-6 ${
          featuredLayout ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-[#5A6560]">
            <span className="font-semibold text-[#1B4D3E] tabular-nums">{service.number}.</span>
            <span aria-hidden="true">·</span>
            <span>{service.focusArea}</span>
            <span aria-hidden="true">·</span>
            <span>{service.pressureLevel}</span>
          </div>

          <h3 className="font-display text-2xl font-semibold leading-tight text-[#15201C] md:text-[28px]">
            {service.name}
          </h3>

          <p className="text-sm leading-relaxed text-[#5A6560] md:text-[15px]">
            {service.shortDescription}
          </p>
        </div>

        <div className="space-y-4 border-t border-[#E3E4DE] pt-4">
          <p className="text-xs font-medium text-[#5A6560]">
            Pria &amp; Wanita · Panggilan 24 Jam
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1B4D3E] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#143A2F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2"
            >
              <WhatsAppOfficialIcon className="h-4 w-4 shrink-0" />
              <span>Pesan WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onSelectDetail(service)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#D4D6CE] bg-transparent px-4 py-2.5 text-sm font-medium text-[#15201C] whitespace-nowrap transition-colors hover:border-[#15201C] hover:bg-[#F7F7F5] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2 cursor-pointer"
            >
              <span>Detail</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
