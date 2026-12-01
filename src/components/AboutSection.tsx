import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  HandHelping,
  Target,
  Users,
} from 'lucide-react';
import { MOSQUE_IMAGES } from '../data/mosqueData';
import { BotanicalLeafAccent, IslamicStarIcon } from './Ornaments';

interface AboutSectionProps {
  onOpenAboutDetail: () => void;
}

const MISSIONS = [
  'Meningkatkan kualitas ibadah',
  'Mengembangkan dakwah Islam',
  'Membina ukhuwah umat',
  'Berperan dalam kegiatan sosial',
];

export function AboutSection({ onOpenAboutDetail }: AboutSectionProps) {
  return (
    <section id="tentang" className="relative overflow-x-clip bg-white py-12 sm:py-16 lg:py-[72px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* LEFT COLUMN: Framed Mosque Interior + Floating Quote Card */}
          <div className="lg:col-span-4 relative">
            {/* Soft botanical leaves accenting left frame like reference */}
            <BotanicalLeafAccent
              side="left"
              className="hidden sm:block absolute -left-8 -bottom-5 z-20 w-24 h-16 opacity-90"
            />

            <div className="relative pr-3 pb-5 sm:pr-4 sm:pb-6">
              {/* Sculpted white-bordered interior frame */}
              <div className="relative overflow-hidden rounded-[26px] rounded-tl-[52px] border-[5px] border-white bg-[#EAF3EC] shadow-[0_14px_34px_rgba(17,72,53,0.14)] aspect-[4/3.1]">
                <img
                  src={MOSQUE_IMAGES.interior}
                  alt="Interior ruang ibadah utama Masjid Al-Ikhlas dengan karpet hijau dan mihrab berukir"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Overlapping Quote Card at bottom-right */}
              <div className="absolute right-0 bottom-0 z-20 w-[168px] sm:w-[178px] rounded-2xl bg-white px-4 py-4 text-center shadow-[0_12px_28px_rgba(15,68,50,0.16)] border border-[#114835]/8">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF3EC] text-[#114835]">
                  <BookOpen className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="text-[12.5px] font-semibold leading-[1.38] text-[#143A2B]">
                  Dengan Ilmu, Kita Dekat kepada Allah
                </p>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Tentang Masjid Narrative + 3 Pillars */}
          <div className="lg:col-span-5 lg:px-2">
            <div className="inline-flex items-center gap-2 mb-2">
              <IslamicStarIcon className="w-4 h-4" />
              <span className="text-[14px] font-semibold text-[#9F792C]">
                Tentang Masjid
              </span>
            </div>

            <h2 className="font-display text-[32px] sm:text-[36px] font-bold leading-[1.18] text-[#113A2B] mb-3.5">
              Masjid Al-Ikhlas
            </h2>

            <p className="text-[14.5px] leading-[1.68] text-[#3B5148] mb-6">
              Masjid Al-Ikhlas adalah rumah ibadah yang dibangun dengan semangat
              kebersamaan, untuk menjadi pusat ibadah, dakwah, pendidikan, dan
              kegiatan sosial bagi seluruh umat.
            </p>

            {/* 3 Pillars separated by hairline vertical dividers */}
            <div className="grid grid-cols-3 divide-x divide-[#E3E9E5] border-y border-[#EEF2EF] py-4 mb-6">
              <div className="flex flex-col items-center text-center px-2">
                <div className="mb-2 flex h-9 w-9 items-center justify-center text-[#114835]">
                  <HandHelping className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <span className="text-[12.5px] font-semibold leading-snug text-[#1D3B30]">
                  Tempat Ibadah Nyaman
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-2">
                <div className="mb-2 flex h-9 w-9 items-center justify-center text-[#114835]">
                  <BookOpen className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <span className="text-[12.5px] font-semibold leading-snug text-[#1D3B30]">
                  Pusat Dakwah dan Pendidikan
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-2">
                <div className="mb-2 flex h-9 w-9 items-center justify-center text-[#114835]">
                  <Users className="w-6 h-6" strokeWidth={1.8} />
                </div>
                <span className="text-[12.5px] font-semibold leading-snug text-[#1D3B30]">
                  Kegiatan Sosial untuk Umat
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenAboutDetail}
              className="mosque-btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
            >
              <span>Selengkapnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* RIGHT COLUMN: Ornate Framed Visi & Misi Card */}
          <div className="lg:col-span-3">
            <div className="relative mt-4 lg:mt-0 rounded-[22px] bg-[#FAF7EE] p-5 pt-7 border border-[#DFCEA4] shadow-[0_8px_24px_rgba(159,121,44,0.08)]">
              {/* Inner delicate Islamic corner frame */}
              <div
                className="pointer-events-none absolute inset-[6px] rounded-[17px] border border-[#DFCEA4]/75"
                aria-hidden="true"
              />

              {/* Top-center Islamic Star Medallion Crest */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7EE] border border-[#DFCEA4] shadow-xs">
                <IslamicStarIcon className="w-6 h-6" fill="#114835" inner="#E3C170" />
              </div>

              <h3 className="relative font-display text-[21px] font-bold text-center text-[#113A2B] mb-4">
                Visi &amp; Misi
              </h3>

              {/* Visi */}
              <div className="relative pb-3.5 mb-3.5 border-b border-[#E7DCC0]">
                <div className="flex items-center gap-2 mb-1.5">
                  <Target className="w-4 h-4 text-[#114835] shrink-0" />
                  <h4 className="text-[14px] font-bold text-[#113A2B]">Visi</h4>
                </div>
                <p className="text-[12.5px] leading-[1.55] text-[#45564D] pl-6">
                  Menjadi masjid yang makmur, bermanfaat dan diridhai Allah SWT.
                </p>
              </div>

              {/* Misi */}
              <div className="relative">
                <div className="flex items-center gap-2 mb-2.5">
                  <ClipboardList className="w-4 h-4 text-[#114835] shrink-0" />
                  <h4 className="text-[14px] font-bold text-[#113A2B]">Misi</h4>
                </div>
                <ul className="space-y-2 pl-1">
                  {MISSIONS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-[#394C42]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D7448] shrink-0 mt-0.5"
                        fill="#1D7448"
                        stroke="#FFFFFF"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
