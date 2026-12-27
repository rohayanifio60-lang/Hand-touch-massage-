import { BRAND_CONFIG } from '../data/spaData';
import { WhatsAppOfficialIcon } from './Icons';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#cara-pesan', label: 'Cara Pesan' },
  { href: '#faq', label: 'FAQ' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E3E4DE]/90 bg-[#F7F7F5]/92 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-18 lg:px-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#beranda"
          className="font-display text-2xl font-semibold tracking-tight text-[#15201C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2 rounded"
        >
          {BRAND_CONFIG.name}
        </a>

        {/* Zone 2: Concise single-line nav links (desktop only; mobile uses Android bottom bar) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-medium text-[#5A6560] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#15201C] hover:underline hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-lg bg-[#1B4D3E] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#143A2F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2 md:min-h-[40px] md:px-4 md:text-sm cursor-pointer"
          >
            <WhatsAppOfficialIcon className="h-4 w-4 shrink-0" />
            <span>Pesan WhatsApp</span>
          </button>
        </div>
      </div>
    </header>
  );
}
