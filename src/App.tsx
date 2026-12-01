import React, { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FinanceBanner } from './components/FinanceBanner';
import { FooterSection } from './components/FooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import {
  AboutDetailModal,
  FinanceReportModal,
  GalleryModal,
  InfaqModal,
  LocationContactModal,
  PrayerScheduleModal,
  ProgramsModal,
  SearchModal,
} from './components/InteractiveModals';
import { Navbar, NavSectionId } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import {
  GALLERY_ITEMS,
  INITIAL_PROGRAMS,
  INITIAL_TRANSACTIONS,
} from './data/mosqueData';
import {
  calculateFinancialSummary,
  GalleryItem,
  ProgramItem,
  TransactionItem,
} from './utils/mosqueLogic';

type ActiveModal =
  | { kind: 'none' }
  | { kind: 'infaq' }
  | { kind: 'prayer' }
  | { kind: 'about' }
  | { kind: 'programs'; selected: ProgramItem | null }
  | { kind: 'gallery'; selected: GalleryItem | null }
  | { kind: 'finance' }
  | { kind: 'location'; tab: 'lokasi' | 'kontak' }
  | { kind: 'search' };

const STORAGE_KEY_TX = 'masjid_al_ikhlas_transactions_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('beranda');
  const [modal, setModal] = useState<ActiveModal>({ kind: 'none' });
  const [programs, setPrograms] = useState<ProgramItem[]>(INITIAL_PROGRAMS);
  const [transactions, setTransactions] = useState<TransactionItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_TX);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore storage access issues
    }
    return INITIAL_TRANSACTIONS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_TX, JSON.stringify(transactions));
    } catch {
      // ignore storage quota issues
    }
  }, [transactions]);

  const financialSummary = useMemo(
    () => calculateFinancialSummary(transactions),
    [transactions]
  );

  // Scroll spy to keep active nav pill in sync with visible section
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'beranda',
      'tentang',
      'kegiatan',
      'galeri',
      'laporan',
      'lokasi',
    ];

    const onScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: NavSectionId = 'beranda';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (section: NavSectionId) => {
    setActiveSection(section);
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddInfaq = (tx: TransactionItem) => {
    setTransactions((prev) => [tx, ...prev]);
  };

  const handleRegisterParticipant = (programId: string) => {
    setPrograms((prev) =>
      prev.map((p) =>
        p.id === programId
          ? { ...p, participantsCount: p.participantsCount + 1 }
          : p
      )
    );
    setModal((prev) => {
      if (prev.kind === 'programs' && prev.selected?.id === programId) {
        return {
          kind: 'programs',
          selected: {
            ...prev.selected,
            participantsCount: prev.selected.participantsCount + 1,
          },
        };
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1C3229]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSearch={() => setModal({ kind: 'search' })}
        onOpenInfaq={() => setModal({ kind: 'infaq' })}
      />

      <main className="flex-1">
        <HeroSection
          onOpenInfaq={() => setModal({ kind: 'infaq' })}
          onOpenPrayerSchedule={() => setModal({ kind: 'prayer' })}
        />

        <AboutSection
          onOpenAboutDetail={() => setModal({ kind: 'about' })}
        />

        <ProgramsSection
          programs={programs}
          onSelectProgram={(program) =>
            setModal({ kind: 'programs', selected: program })
          }
          onOpenAllPrograms={() =>
            setModal({ kind: 'programs', selected: null })
          }
        />

        <GallerySection
          items={GALLERY_ITEMS}
          onSelectItem={(item) =>
            setModal({ kind: 'gallery', selected: item })
          }
          onOpenAllGallery={() => setModal({ kind: 'gallery', selected: null })}
        />

        <FinanceBanner
          pemasukan={financialSummary.pemasukan}
          pengeluaran={financialSummary.pengeluaran}
          saldoAkhir={financialSummary.saldoAkhir}
          onOpenFullReport={() => setModal({ kind: 'finance' })}
        />
      </main>

      <FooterSection
        onNavigate={handleNavigate}
        onOpenLocationContact={(tab) => setModal({ kind: 'location', tab })}
      />

      {/* Interactive Modals */}
      {modal.kind === 'infaq' && (
        <InfaqModal
          onClose={() => setModal({ kind: 'none' })}
          onSubmitInfaq={handleAddInfaq}
        />
      )}

      {modal.kind === 'prayer' && (
        <PrayerScheduleModal onClose={() => setModal({ kind: 'none' })} />
      )}

      {modal.kind === 'about' && (
        <AboutDetailModal
          onClose={() => setModal({ kind: 'none' })}
          onOpenInfaq={() => setModal({ kind: 'infaq' })}
        />
      )}

      {modal.kind === 'programs' && (
        <ProgramsModal
          programs={programs}
          selectedProgram={modal.selected}
          onSelectProgram={(selected) =>
            setModal({ kind: 'programs', selected })
          }
          onRegisterParticipant={handleRegisterParticipant}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'gallery' && (
        <GalleryModal
          items={GALLERY_ITEMS}
          activeItem={modal.selected}
          onSelectItem={(selected) => setModal({ kind: 'gallery', selected })}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'finance' && (
        <FinanceReportModal
          transactions={transactions}
          onClose={() => setModal({ kind: 'none' })}
          onOpenInfaq={() => setModal({ kind: 'infaq' })}
        />
      )}

      {modal.kind === 'location' && (
        <LocationContactModal
          initialTab={modal.tab}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}

      {modal.kind === 'search' && (
        <SearchModal
          programs={programs}
          gallery={GALLERY_ITEMS}
          transactions={transactions}
          onSelectProgram={(p) => setModal({ kind: 'programs', selected: p })}
          onSelectGallery={(g) => setModal({ kind: 'gallery', selected: g })}
          onOpenFinance={() => setModal({ kind: 'finance' })}
          onClose={() => setModal({ kind: 'none' })}
        />
      )}
    </div>
  );
}
