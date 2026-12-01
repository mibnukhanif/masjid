import React, { useState } from 'react';
import { HandHeart, Menu, Search, X } from 'lucide-react';
import { MosqueLogoMark } from './Ornaments';

export type NavSectionId =
  | 'beranda'
  | 'tentang'
  | 'kegiatan'
  | 'galeri'
  | 'laporan'
  | 'lokasi'
  | 'kontak';

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'kontak', label: 'Kontak' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  onOpenSearch: () => void;
  onOpenInfaq: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onOpenSearch,
  onOpenInfaq,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-white/95 via-[#F8FBF9]/92 to-[#ECF4FC]/90 backdrop-blur-md border-b border-[#114835]/8">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835] rounded-lg"
        >
          <MosqueLogoMark variant="header" className="w-9 h-8 sm:w-11 sm:h-9 shrink-0" />
          <div className="leading-none">
            <span className="block text-[11px] sm:text-[12px] font-semibold tracking-wide text-[#114835]">
              Masjid
            </span>
            <span className="block font-display text-[19px] sm:text-[22px] font-bold tracking-tight text-[#114835] whitespace-nowrap">
              Al-Ikhlas
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1.5 xl:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835] ${
                  isActive
                    ? 'bg-[#114835] text-white shadow-sm'
                    : 'text-[#1F3A2F] hover:text-[#114835] hover:bg-[#114835]/6'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari kegiatan, galeri, atau laporan"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#143D2D] hover:bg-[#114835]/8 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
          >
            <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={onOpenInfaq}
            className="gold-btn-gradient inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-[12px] sm:text-[14px] font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F792C]"
          >
            <HandHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Infaq Sekarang</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-[#114835] hover:bg-[#114835]/8 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#114835]/10 bg-white px-5 py-4 shadow-lg">
          <nav aria-label="Navigasi seluler" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#114835] text-white'
                      : 'text-[#1F3A2F] bg-[#F5F8F6] hover:bg-[#EAF3EC]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
