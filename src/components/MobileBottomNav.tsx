import { CalendarCheck, Flower2, Home, ShieldCheck } from 'lucide-react';

export type MobileNavSection = 'beranda' | 'layanan' | 'keunggulan' | 'pesan';

interface MobileBottomNavProps {
  activeSection: MobileNavSection;
  onNavigate: (section: Exclude<MobileNavSection, 'pesan'>) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: Array<{
  id: MobileNavSection;
  label: string;
  ariaLabel: string;
}> = [
  { id: 'beranda', label: 'Beranda', ariaLabel: 'Buka bagian Beranda' },
  { id: 'layanan', label: 'Layanan', ariaLabel: 'Lihat daftar Layanan pijat' },
  { id: 'keunggulan', label: 'Keunggulan', ariaLabel: 'Lihat Keunggulan HandTouch' },
  { id: 'pesan', label: 'Pesan', ariaLabel: 'Buka formulir pesan cepat WhatsApp' },
];

export function MobileBottomNav({
  activeSection,
  onNavigate,
  onOpenBooking,
}: MobileBottomNavProps) {
  const renderIcon = (id: MobileNavSection, isActive: boolean) => {
    const iconClass = `h-[20px] w-[20px] transition-colors ${
      isActive ? 'text-[#1B4D3E]' : 'text-[#5A6560]'
    }`;

    switch (id) {
      case 'beranda':
        return <Home className={iconClass} strokeWidth={isActive ? 2.25 : 1.75} />;
      case 'layanan':
        return <Flower2 className={iconClass} strokeWidth={isActive ? 2.25 : 1.75} />;
      case 'keunggulan':
        return <ShieldCheck className={iconClass} strokeWidth={isActive ? 2.25 : 1.75} />;
      case 'pesan':
        return <CalendarCheck className={iconClass} strokeWidth={isActive ? 2.25 : 1.75} />;
    }
  };

  return (
    <nav
      aria-label="Navigasi seluler bawah"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E3E4DE] bg-[#FFFFFF]/95 backdrop-blur-md pb-safe md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                if (item.id === 'pesan') {
                  onOpenBooking();
                } else {
                  onNavigate(item.id);
                }
              }}
              className="group flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer"
            >
              <span
                className={`flex h-7 w-14 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-[#1B4D3E]/12' : 'bg-transparent group-hover:bg-[#15201C]/5'
                }`}
              >
                {renderIcon(item.id, isActive)}
              </span>
              <span
                className={`text-[11px] leading-tight whitespace-nowrap transition-colors ${
                  isActive ? 'font-semibold text-[#15201C]' : 'font-medium text-[#5A6560]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
