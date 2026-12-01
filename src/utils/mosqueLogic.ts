export interface ProgramItem {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Ibadah' | 'Pendidikan' | 'Sosial' | 'Dakwah';
  schedule: string;
  location: string;
  coordinator: string;
  description: string;
  image: string;
  imagePosition: string;
  iconKey: 'book' | 'users' | 'prayer' | 'heart' | 'mic';
  participantsCount: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Foto' | 'Video';
  date: string;
  caption: string;
  image: string;
  imageClassName: string;
  duration?: string;
}

export interface TransactionItem {
  id: string;
  date: string;
  title: string;
  category: string;
  type: 'pemasukan' | 'pengeluaran';
  amount: number;
  donorOrNote?: string;
}

export interface PrayerTime {
  id: string;
  name: string;
  time: string; // HH:MM
  isMain: boolean;
}

export interface InfaqDraft {
  donorName: string;
  amount: number;
  category: string;
  paymentMethod: string;
  note?: string;
}

export interface SearchResult {
  id: string;
  type: 'program' | 'galeri' | 'laporan';
  title: string;
  subtitle: string;
  refId: string;
}

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  const isNegative = safeAmount < 0;
  const formatted = Math.abs(safeAmount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${isNegative ? '-' : ''}Rp ${formatted}`;
}

export function calculateFinancialSummary(transactions: TransactionItem[]): {
  pemasukan: number;
  pengeluaran: number;
  saldoAkhir: number;
} {
  let pemasukan = 0;
  let pengeluaran = 0;

  for (const tx of transactions) {
    if (tx.type === 'pemasukan') {
      pemasukan += tx.amount;
    } else {
      pengeluaran += tx.amount;
    }
  }

  return {
    pemasukan,
    pengeluaran,
    saldoAkhir: pemasukan - pengeluaran,
  };
}

export function validateInfaqInput(draft: InfaqDraft): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!draft.donorName.trim()) {
    errors.donorName = 'Nama donatur wajib diisi (atau tulis Hamba Allah).';
  }
  if (!Number.isFinite(draft.amount) || draft.amount < 10000) {
    errors.amount = 'Minimal nominal infaq adalah Rp 10.000.';
  }
  if (!draft.category.trim()) {
    errors.category = 'Pilih peruntukan infaq terlebih dahulu.';
  }
  if (!draft.paymentMethod.trim()) {
    errors.paymentMethod = 'Pilih metode pembayaran.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function parseTimeToMinutes(timeStr: string): number {
  const [hStr, mStr] = timeStr.split(':');
  const h = Number.parseInt(hStr ?? '0', 10);
  const m = Number.parseInt(mStr ?? '0', 10);
  return h * 60 + m;
}

export function getNextPrayer(
  prayers: PrayerTime[],
  nowMinutes: number
): {
  next: PrayerTime;
  minutesRemaining: number;
  isTomorrow: boolean;
} {
  const mainPrayers = prayers.filter((p) => p.isMain);
  const pool = mainPrayers.length > 0 ? mainPrayers : prayers;

  for (const prayer of pool) {
    const pMin = parseTimeToMinutes(prayer.time);
    if (pMin > nowMinutes) {
      return {
        next: prayer,
        minutesRemaining: pMin - nowMinutes,
        isTomorrow: false,
      };
    }
  }

  const first = pool[0];
  const firstMin = parseTimeToMinutes(first.time);
  return {
    next: first,
    minutesRemaining: 24 * 60 - nowMinutes + firstMin,
    isTomorrow: true,
  };
}

export function formatCountdown(minutesRemaining: number): string {
  const safe = Math.max(0, Math.round(minutesRemaining));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours === 0) {
    return `${mins} menit lagi`;
  }
  if (mins === 0) {
    return `${hours} jam lagi`;
  }
  return `${hours} jam ${mins} menit lagi`;
}

export function searchMosqueContent(
  query: string,
  programs: ProgramItem[],
  gallery: GalleryItem[],
  transactions: TransactionItem[]
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const p of programs) {
    if (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.coordinator.toLowerCase().includes(q)
    ) {
      results.push({
        id: `prog-${p.id}`,
        type: 'program',
        title: p.title,
        subtitle: `${p.category} · ${p.schedule}`,
        refId: p.id,
      });
    }
  }

  for (const g of gallery) {
    if (
      g.title.toLowerCase().includes(q) ||
      g.caption.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q)
    ) {
      results.push({
        id: `gal-${g.id}`,
        type: 'galeri',
        title: g.title,
        subtitle: `${g.category} · ${g.date}`,
        refId: g.id,
      });
    }
  }

  for (const t of transactions) {
    if (
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    ) {
      results.push({
        id: `tx-${t.id}`,
        type: 'laporan',
        title: t.title,
        subtitle: `${t.type === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran'} · ${formatRupiah(t.amount)}`,
        refId: t.id,
      });
    }
  }

  return results;
}

export function generateFinanceCsv(transactions: TransactionItem[]): string {
  const header = ['Tanggal', 'Keterangan', 'Kategori', 'Jenis', 'Nominal (IDR)'];
  const rows = transactions.map((t) => [
    t.date,
    `"${t.title.replace(/"/g, '""')}"`,
    `"${t.category.replace(/"/g, '""')}"`,
    t.type === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran',
    String(t.amount),
  ]);
  return [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
