import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { GalleryItem } from '../utils/mosqueLogic';
import { IslamicStarIcon } from './Ornaments';

interface GallerySectionProps {
  items: GalleryItem[];
  onSelectItem: (item: GalleryItem) => void;
  onOpenAllGallery: () => void;
}

export function GallerySection({
  items,
  onSelectItem,
  onOpenAllGallery,
}: GallerySectionProps) {
  const featured = items.slice(0, 4);

  return (
    <section id="galeri" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left Intro Column */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="inline-flex items-center gap-2 mb-2">
              <IslamicStarIcon className="w-4 h-4" />
              <span className="text-[14px] font-semibold text-[#9F792C]">
                Galeri Kegiatan
              </span>
            </div>

            <h2
              className="font-display text-[28px] sm:text-[31px] font-bold leading-[1.2] text-[#113A2B] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Dokumentasi Program &amp; Kegiatan Kami
            </h2>

            <p className="text-[14px] leading-[1.6] text-[#455A51] mb-5">
              Berbagai momen berharga kegiatan di Masjid Al-Ikhlas dalam bentuk
              foto dan video.
            </p>

            <button
              type="button"
              onClick={onOpenAllGallery}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#C7D3CC] px-5 py-2 text-[13.5px] font-semibold text-[#114835] shadow-2xs hover:bg-[#F3F8F4] hover:border-[#114835]/35 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
            >
              <span>Lihat Galeri</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right 4-Photo Strip */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {featured.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  aria-label={`Lihat dokumentasi: ${item.title}`}
                  className="group relative aspect-[4/3.6] overflow-hidden rounded-2xl bg-[#EAF3EC] shadow-[0_6px_18px_rgba(17,72,53,0.1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${item.imageClassName} transition-transform duration-300 group-hover:scale-110`}
                  />
                  {/* Subtle hover caption scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3A2A]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                    <span className="text-[12px] font-semibold text-white leading-snug line-clamp-2 text-left">
                      {item.title}
                    </span>
                  </div>
                  {item.category === 'Video' && (
                    <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0E3E2E]/80 text-white shadow-xs">
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
