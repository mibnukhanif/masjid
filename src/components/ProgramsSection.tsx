import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Heart,
  Mic,
  Users,
  UsersRound,
} from 'lucide-react';
import { ProgramItem } from '../utils/mosqueLogic';
import { BotanicalLeafAccent, IslamicStarIcon } from './Ornaments';

interface ProgramsSectionProps {
  programs: ProgramItem[];
  onSelectProgram: (program: ProgramItem) => void;
  onOpenAllPrograms: () => void;
}

function ProgramIcon({ iconKey }: { iconKey: ProgramItem['iconKey'] }) {
  switch (iconKey) {
    case 'book':
      return <BookOpen className="w-5 h-5 text-[#114835]" strokeWidth={2} />;
    case 'users':
      return <Users className="w-5 h-5 text-[#114835]" strokeWidth={2} />;
    case 'prayer':
      return <UsersRound className="w-5 h-5 text-[#114835]" strokeWidth={2} />;
    case 'heart':
      return (
        <Heart
          className="w-5 h-5 text-[#114835]"
          fill="#114835"
          strokeWidth={1.8}
        />
      );
    case 'mic':
      return <Mic className="w-5 h-5 text-[#114835]" strokeWidth={2} />;
  }
}

export function ProgramsSection({
  programs,
  onSelectProgram,
  onOpenAllPrograms,
}: ProgramsSectionProps) {
  return (
    <section
      id="kegiatan"
      className="relative overflow-hidden mosque-geo-pattern-light py-14 sm:py-16 lg:py-[68px]"
    >
      {/* Decorative leaves on bottom-left & bottom-right corners matching reference */}
      <BotanicalLeafAccent
        side="left"
        className="hidden sm:block absolute -left-4 -bottom-4 z-10 w-36 h-24 opacity-90"
      />
      <BotanicalLeafAccent
        side="right"
        className="hidden sm:block absolute -right-4 -bottom-4 z-10 w-36 h-24 opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-[640px] mx-auto mb-9">
          <div className="inline-flex items-center gap-2 mb-1.5">
            <IslamicStarIcon className="w-4 h-4" />
            <span className="text-[14px] font-semibold text-[#9F792C]">
              Kegiatan Masjid
            </span>
          </div>
          <h2 className="font-display text-[30px] sm:text-[36px] font-bold leading-tight text-[#113A2B] mb-2">
            Program Unggulan Kami
          </h2>
          <p className="text-[14.5px] text-[#3F564D]">
            Berbagai kegiatan untuk meningkatkan keimanan dan kebersamaan umat
          </p>
        </div>

        {/* 5-Column Program Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-9">
          {programs.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => onSelectProgram(program)}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white text-left shadow-[0_6px_20px_rgba(17,72,53,0.08)] border border-[#114835]/8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(17,72,53,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#DCE8DF]">
                <img
                  src={program.image}
                  alt={program.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${program.imagePosition} transition-transform duration-300 group-hover:scale-105`}
                />
              </div>

              <div className="flex flex-1 items-center gap-2.5 px-3.5 py-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF3EC] group-hover:bg-[#DCECE0] transition-colors">
                  <ProgramIcon iconKey={program.iconKey} />
                </span>
                <span className="text-[13.5px] font-bold leading-[1.3] text-[#143A2B] whitespace-pre-line">
                  {program.shortTitle}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Centered CTA Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenAllPrograms}
            className="mosque-btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114835]"
          >
            <span>Lihat Semua Kegiatan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
