import React from 'react';
import { ArrowRight, CalendarDays, HandHeart } from 'lucide-react';
import { MOSQUE_IMAGES } from '../data/mosqueData';
import { HeroBottomCurve, MiniMosqueBadgeIcon } from './Ornaments';

interface HeroSectionProps {
  onOpenInfaq: () => void;
  onOpenPrayerSchedule: () => void;
}

export function HeroSection({
  onOpenInfaq,
  onOpenPrayerSchedule,
}: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-white pt-8 pb-24 sm:pt-10 sm:pb-28 lg:pt-14 lg:pb-32"
    >
      {/* Full-bleed mosque backdrop positioned cleanly on right so left seam is completely hidden */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-y-0 left-0 sm:left-[18%] lg:left-[22%] right-0">
          <img
            src={MOSQUE_IMAGES.hero}
            alt="Eksterior Masjid Al-Ikhlas Jakarta Timur dengan kubah hijau dan menara megah"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[74%_44%] sm:object-[68%_42%] lg:object-[72%_40%]"
          />
        </div>
        {/* Mobile readability scrim */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.84) 55%, rgba(255,255,255,0.52) 100%)',
          }}
        />
        {/* Desktop & tablet smooth horizontal fade eliminating any edge seam */}
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(254,255,254,0.99) 34%, rgba(252,254,252,0.93) 45%, rgba(250,253,251,0.55) 56%, rgba(255,255,255,0) 69%)',
          }}
        />
        {/* Soft top highlight so header seamlessly meets sky */}
        <div
          className="absolute inset-x-0 top-0 h-14"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-[610px] py-4 sm:py-6 lg:py-8">
          {/* Small Mosque Kicker Tag matching reference */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F2]/95 border border-[#D4AD5B]/35 px-3.5 py-1.5 shadow-xs mb-5">
            <MiniMosqueBadgeIcon className="w-4 h-4 shrink-0" />
            <span className="text-[13px] font-semibold text-[#114835]">
              Masjid Al-Ikhlas
            </span>
          </div>

          {/* Hero Display Headline — exact 2-line cadence matching reference */}
          <h1 className="font-display text-[32px] sm:text-[43px] lg:text-[48px] font-bold leading-[1.16] tracking-[-0.015em] text-[#113A2B] mb-4">
            Bersama Membangun
            <br className="hidden sm:inline" /> Masjid, Meraih Ridha-Nya
          </h1>

          {/* Subtitle */}
          <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#283F36] max-w-[495px] mb-8">
            Masjid Al-Ikhlas hadir sebagai pusat ibadah, dakwah dan kegiatan umat
            untuk membangun masyarakat yang lebih baik dan bertakwa.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenInfaq}
              className="mosque-btn-gradient inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
            >
              <HandHeart className="w-4 h-4 text-[#E3C170]" />
              <span>Infaq Online</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenPrayerSchedule}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/95 border border-[#C5A459]/55 px-6 py-3 text-[14px] font-semibold text-[#114835] shadow-xs hover:bg-[#FAF7EE] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
            >
              <CalendarDays className="w-4 h-4 text-[#114835]" />
              <span>Jadwal Sholat</span>
              <ArrowRight className="w-4 h-4 text-[#114835]" />
            </button>
          </div>
        </div>
      </div>

      {/* Signature sweeping emerald & gold curved wave */}
      <HeroBottomCurve />
    </section>
  );
}
