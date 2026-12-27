import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Flower2,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import {
  ADVANTAGES,
  BOOKING_STEPS,
  BRAND_CONFIG,
  FAQ_ITEMS,
  SPA_SERVICES,
  type SpaService,
} from './data/spaData';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from './utils/whatsapp';
import { Header } from './components/Header';
import { MobileBottomNav, type MobileNavSection } from './components/MobileBottomNav';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ServiceCard } from './components/ServiceCard';
import { ServiceModal } from './components/ServiceModal';
import { BookingSheet } from './components/BookingSheet';
import { BotanicalMark, WhatsAppOfficialIcon } from './components/Icons';

export default function App() {
  const [selectedService, setSelectedService] = useState<SpaService | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceName, setBookingServiceName] = useState<string | undefined>(undefined);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [activeMobileSection, setActiveMobileSection] = useState<MobileNavSection>('beranda');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const generalWaUrl = buildWhatsAppUrl(
    buildGeneralWhatsAppMessage(),
    BRAND_CONFIG.rawPhone
  );

  useEffect(() => {
    const sectionIds: Array<Exclude<MobileNavSection, 'pesan'>> = [
      'beranda',
      'layanan',
      'keunggulan',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as Exclude<MobileNavSection, 'pesan'>;
          if (sectionIds.includes(id)) {
            setActiveMobileSection(id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenBooking = (serviceName?: string) => {
    setBookingServiceName(serviceName);
    setIsBookingOpen(true);
  };

  const handleMobileNavigate = (section: Exclude<MobileNavSection, 'pesan'>) => {
    setActiveMobileSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#18201D]">
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="pb-24 md:pb-0">
        {/* Hero Section */}
        <section
          id="beranda"
          className="scroll-mt-16 border-b border-[#E3E4DE] bg-[#F7F7F5]"
        >
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Copy Column */}
              <div className="flex flex-col justify-center gap-6 lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#1B4D3E] sm:text-sm">
                  {BRAND_CONFIG.hoursLabel} · {BRAND_CONFIG.serviceModeLabel} ·{' '}
                  {BRAND_CONFIG.audienceLabel}
                </p>

                <h1 className="font-display text-balance text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-[1.06] tracking-tight text-[#15201C]">
                  HandTouch Massage &amp; Spa
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-[#5A6560] md:text-[17px]">
                  Perawatan pijat dan spa panggilan dengan terapis profesional untuk pria dan
                  wanita. Hadir langsung ke rumah, apartemen, atau hotel Anda kapan saja selama
                  24 jam penuh.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#1B4D3E] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#143A2F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <WhatsAppOfficialIcon className="h-5 w-5 shrink-0" />
                    <span>Pesan via WhatsApp</span>
                  </button>

                  <a
                    href="#layanan"
                    className="inline-flex min-h-[48px] items-center px-2 py-2 text-sm font-semibold text-[#15201C] underline decoration-[#1B4D3E]/50 underline-offset-8 transition-colors hover:decoration-[#1B4D3E] whitespace-nowrap"
                  >
                    Lihat 5 Layanan
                  </a>
                </div>
              </div>

              {/* Right Hero Media Column */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E3E4DE] bg-[#15201C] lg:h-full lg:min-h-[380px] lg:aspect-auto">
                  {!heroImgFailed ? (
                    <img
                      src={BRAND_CONFIG.heroImage}
                      alt={BRAND_CONFIG.heroImageAlt}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1B4D3E] to-[#15201C] p-8 text-center text-[#ECECE6]">
                      <BotanicalMark className="h-12 w-12 text-[#ECECE6]/80" />
                      <p className="font-display text-3xl font-medium">
                        {BRAND_CONFIG.fullName}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Clean full-width key facts strip beneath hero split */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#E3E4DE] pt-8 md:mt-14 md:grid-cols-4 md:gap-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A6560]">
                  <Clock className="h-4 w-4 text-[#1B4D3E]" strokeWidth={1.75} />
                  <span>Jam Operasional</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#15201C] tabular-nums">
                  24 Jam
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A6560]">
                  <MapPin className="h-4 w-4 text-[#1B4D3E]" strokeWidth={1.75} />
                  <span>Sistem Layanan</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#15201C]">
                  Khusus Panggilan
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A6560]">
                  <Users className="h-4 w-4 text-[#1B4D3E]" strokeWidth={1.75} />
                  <span>Tamu &amp; Terapis</span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#15201C]">
                  Pria &amp; Wanita
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5A6560]">
                  <Phone className="h-4 w-4 text-[#1B4D3E]" strokeWidth={1.75} />
                  <span>WhatsApp Resmi</span>
                </div>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display block text-2xl font-semibold text-[#1B4D3E] tabular-nums transition-colors hover:text-[#143A2F]"
                >
                  {BRAND_CONFIG.displayPhone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Showcase Section */}
        <section id="layanan" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-medium text-[#1B4D3E] sm:text-sm">
                  Menu Perawatan Pilihan
                </p>
                <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-[#15201C] md:text-5xl">
                  Lima Layanan Pijat &amp; Spa Profesional
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#5A6560] text-balance">
                Seluruh perawatan dilayani tanpa tampilan harga di situs. Silakan langsung
                hubungi WhatsApp resmi kami untuk informasi lengkap dan penjadwalan.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
              {SPA_SERVICES.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  featuredLayout={index === 0}
                  onSelectDetail={(svc) => setSelectedService(svc)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Dark Botanical Advantages Section */}
        <section
          id="keunggulan"
          className="scroll-mt-16 bg-[#15201C] py-16 text-[#ECECE6] md:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-3">
                <BotanicalMark className="h-8 w-8 text-[#9EC1B3]" />
                <h2 className="font-display text-balance text-3xl font-semibold leading-tight tracking-wide text-white md:text-5xl">
                  Kenyamanan Spa Pribadi Tanpa Harus Keluar Rumah
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed tracking-[0.01em] text-[#B6C2BC] md:text-[15px]">
                Kami menjaga standar kerapian, etika layanan, dan ketepatan waktu agar sesi
                relaksasi Anda terasa tenang sejak pesan pertama dikirim.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {ADVANTAGES.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-col gap-3 border-t border-white/15 pt-5 lg:border-t-0 lg:pt-0"
                >
                  <span className="text-sm font-semibold text-[#9EC1B3] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed tracking-[0.01em] text-[#B6C2BC]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Flow Section */}
        <section id="cara-pesan" className="scroll-mt-16 border-b border-[#E3E4DE] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl space-y-2.5">
              <p className="text-xs font-medium text-[#1B4D3E] sm:text-sm">
                Alur Pemesanan Cepat
              </p>
              <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-[#15201C] md:text-5xl">
                Tiga Langkah Mudah Memesan Terapis
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {BOOKING_STEPS.map((step) => (
                <div key={step.number} className="space-y-3 border-t border-[#D4D6CE] pt-6">
                  <span className="font-display text-4xl font-semibold text-[#1B4D3E] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-semibold text-[#15201C]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#5A6560]">{step.description}</p>
                </div>
              ))}
            </div>

            {/* Direct CTA Block */}
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E3E4DE] bg-white p-7 md:flex-row md:items-center md:p-10">
              <div className="max-w-xl space-y-2">
                <h3 className="font-display text-3xl font-semibold leading-tight text-[#15201C]">
                  Siap Beristirahat Nyaman Hari Ini?
                </h3>
                <p className="text-sm leading-relaxed text-[#5A6560] md:text-[15px]">
                  Tim admin HandTouch siap merespons 24 jam melalui WhatsApp{' '}
                  <span className="font-semibold text-[#15201C] tabular-nums">
                    {BRAND_CONFIG.displayPhone}
                  </span>{' '}
                  untuk pemesanan panggilan khusus pria maupun wanita.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1DA851] active:scale-[0.98]"
                >
                  <WhatsAppOfficialIcon className="h-5 w-5 shrink-0" />
                  <span>Chat Langsung WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#D4D6CE] px-5 py-3 text-sm font-semibold text-[#15201C] whitespace-nowrap transition-colors hover:border-[#15201C] hover:bg-[#F7F7F5] cursor-pointer"
                >
                  Isi Format Pesan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="scroll-mt-16 py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 space-y-2.5 text-left md:text-center">
              <p className="text-xs font-medium text-[#1B4D3E] sm:text-sm">
                Pertanyaan Umum
              </p>
              <h2 className="font-display text-balance text-3xl font-semibold leading-tight text-[#15201C] md:text-5xl">
                Informasi Sebelum Memesan
              </h2>
            </div>

            <div className="divide-y divide-[#E3E4DE] border-y border-[#E3E4DE]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#1B4D3E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer"
                    >
                      <span className="text-base font-semibold text-[#15201C]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5A6560] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1B4D3E]' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#5A6560] md:text-[15px]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E3E4DE] bg-white pb-24 pt-12 md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm space-y-3">
              <div className="flex items-center gap-2 text-[#15201C]">
                <BotanicalMark className="h-6 w-6 text-[#1B4D3E]" />
                <span className="font-display text-2xl font-semibold">
                  {BRAND_CONFIG.fullName}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#5A6560]">
                Layanan pijat dan spa panggilan profesional buka 24 jam untuk pria dan wanita.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:gap-14">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#15201C]">Layanan</p>
                <ul className="space-y-2 text-sm text-[#5A6560]">
                  {SPA_SERVICES.map((svc) => (
                    <li key={svc.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedService(svc)}
                        className="inline-flex items-center gap-1.5 text-left transition-colors hover:text-[#1B4D3E] cursor-pointer"
                      >
                        <Flower2 className="h-3.5 w-3.5 text-[#1B4D3E]/70" strokeWidth={1.75} />
                        <span>{svc.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-sm font-semibold text-[#15201C]">Kontak Resmi</p>
                <p className="text-sm text-[#5A6560]">Buka 24 Jam · Khusus Panggilan</p>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] tabular-nums hover:underline hover:underline-offset-4"
                >
                  <WhatsAppOfficialIcon className="h-4 w-4 text-[#25D366]" />
                  <span>{BRAND_CONFIG.displayPhone}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E3E4DE] pt-6 text-xs text-[#5A6560] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} HandTouch Massage &amp; Spa. Seluruh hak cipta dilindungi.</p>
            <p>Khusus layanan panggilan (outcall) · Pria &amp; Wanita</p>
          </div>
        </div>
      </footer>

      {/* Android-style bottom navigation on mobile */}
      <MobileBottomNav
        activeSection={activeMobileSection}
        onNavigate={handleMobileNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Official WhatsApp floating action button at bottom right */}
      <FloatingWhatsApp />

      {/* Service Detail Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      {/* Quick Booking Sheet */}
      <BookingSheet
        isOpen={isBookingOpen}
        initialServiceName={bookingServiceName}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
