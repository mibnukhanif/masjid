import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { DKM_INFO } from '../data/mosqueData';
import { NavSectionId } from './Navbar';
import {
  FooterGeometricBorder,
  JakartaMapCard,
  MosqueLogoMark,
} from './Ornaments';

interface FooterSectionProps {
  onNavigate: (section: NavSectionId) => void;
  onOpenLocationContact: (tab: 'lokasi' | 'kontak') => void;
}

export function FooterSection({
  onNavigate,
  onOpenLocationContact,
}: FooterSectionProps) {
  return (
    <footer id="lokasi" className="bg-[#0E3E2E] text-white">
      {/* Upper 4-Column Footer */}
      <div
        id="kontak"
        className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8 py-10 sm:py-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 lg:divide-x lg:divide-white/12">
          {/* Column 1: Mosque Brand */}
          <div className="lg:col-span-3 lg:pr-6">
            <div className="flex items-center gap-3 mb-3">
              <MosqueLogoMark variant="footer" className="w-12 h-10 shrink-0" />
              <div className="leading-none">
                <span className="block text-[12px] font-medium text-[#E5C97D]">
                  Masjid
                </span>
                <span className="block font-display text-[23px] font-bold text-white whitespace-nowrap">
                  Al-Ikhlas
                </span>
              </div>
            </div>
            <p className="font-display italic text-[14px] leading-relaxed text-[#CDE0D6]">
              Bersama dalam Iman,
              <br />
              Menuju Ridha Allah
            </p>
          </div>

          {/* Column 2: Kontak Kami */}
          <div className="lg:col-span-3 lg:px-6">
            <h3 className="text-[15px] font-bold text-white mb-3.5">
              Kontak Kami
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#DCEAE3]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLocationContact('kontak')}
                  className="inline-flex items-center gap-2.5 hover:text-[#E8CB80] transition-colors text-left cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#DFBA63] shrink-0" />
                  <span>{DKM_INFO.phone}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLocationContact('kontak')}
                  className="inline-flex items-center gap-2.5 hover:text-[#E8CB80] transition-colors text-left cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#DFBA63] shrink-0" />
                  <span>{DKM_INFO.email}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLocationContact('lokasi')}
                  className="inline-flex items-start gap-2.5 hover:text-[#E8CB80] transition-colors text-left cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-[#DFBA63] shrink-0 mt-0.5" />
                  <span>Jl. Melati No. 10, Jakarta Timur</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Tautan Cepat */}
          <div className="lg:col-span-3 lg:px-6">
            <h3 className="text-[15px] font-bold text-white mb-3.5">
              Tautan Cepat
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13.5px] text-[#DCEAE3]">
              <button
                type="button"
                onClick={() => onNavigate('tentang')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Tentang Kami
              </button>
              <button
                type="button"
                onClick={() => onNavigate('laporan')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Laporan
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kegiatan')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Kegiatan
              </button>
              <button
                type="button"
                onClick={() => onOpenLocationContact('lokasi')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Lokasi
              </button>
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Galeri
              </button>
              <button
                type="button"
                onClick={() => onOpenLocationContact('kontak')}
                className="text-left hover:text-[#E8CB80] transition-colors cursor-pointer"
              >
                Kontak
              </button>
            </div>
          </div>

          {/* Column 4: Lokasi Masjid Map Card */}
          <div className="lg:col-span-3 lg:pl-6">
            <h3 className="text-[15px] font-bold text-white mb-3">
              Lokasi Masjid
            </h3>
            <JakartaMapCard onClick={() => onOpenLocationContact('lokasi')} />
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Social Bar */}
      <div className="bg-[#0B3325] border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-6 lg:px-8 py-4">
          <p className="text-[12.5px] text-[#C5DBD0]">
            © 2025 Masjid Al-Ikhlas. Semua Hak Dilindungi.
          </p>

          <div className="flex items-center gap-2.5">
            {/* Facebook */}
            <button
              type="button"
              onClick={() => onOpenLocationContact('kontak')}
              aria-label="Facebook Masjid Al-Ikhlas"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E3E2E] hover:bg-[#E8CB80] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </button>

            {/* YouTube */}
            <button
              type="button"
              onClick={() => onOpenLocationContact('kontak')}
              aria-label="YouTube Masjid Al-Ikhlas"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E3E2E] hover:bg-[#E8CB80] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.19 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15.25V8.75L15.4 12 10 15.25z" />
              </svg>
            </button>

            {/* Instagram */}
            <button
              type="button"
              onClick={() => onOpenLocationContact('kontak')}
              aria-label="Instagram Masjid Al-Ikhlas"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E3E2E] hover:bg-[#E8CB80] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.21 8.8 2.2 12 2.2m0 1.8c-3.15 0-3.52.01-4.76.07-.98.04-1.52.21-1.88.35-.47.18-.81.4-1.16.75-.35.35-.57.69-.75 1.16-.14.36-.31.9-.35 1.88-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.04.98.21 1.52.35 1.88.18.47.4.81.75 1.16.35.35.69.57 1.16.75.36.14.9.31 1.88.35 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.98-.04 1.52-.21 1.88-.35.47-.18.81-.4 1.16-.75.35-.35.57-.69.75-1.16.14-.36.31-.9.35-1.88.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.98-.21-1.52-.35-1.88a3.1 3.1 0 0 0-.75-1.16 3.1 3.1 0 0 0-1.16-.75c-.36-.14-.9-.31-1.88-.35-1.24-.06-1.61-.07-4.76-.07M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4m6.4-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0" />
              </svg>
            </button>

            {/* WhatsApp */}
            <button
              type="button"
              onClick={() => onOpenLocationContact('kontak')}
              aria-label="WhatsApp Masjid Al-Ikhlas"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E3E2E] hover:bg-[#E8CB80] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m5.81 13.97c-.25.7-1.44 1.33-1.99 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.31-5.09-4.51-.15-.2-1.22-1.62-1.22-3.09s.77-2.2 1.04-2.5c.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Signature Islamic Geometric Bottom Band */}
      <FooterGeometricBorder />
    </footer>
  );
}
