import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  HandHeart,
  Mail,
  MapPin,
  Phone,
  Play,
  Search,
  Send,
  Users,
  X,
} from 'lucide-react';
import {
  DKM_INFO,
  JAKARTA_PRAYER_TIMES,
  MOSQUE_IMAGES,
} from '../data/mosqueData';
import {
  calculateFinancialSummary,
  formatCountdown,
  formatRupiah,
  GalleryItem,
  generateFinanceCsv,
  getNextPrayer,
  ProgramItem,
  searchMosqueContent,
  TransactionItem,
  validateInfaqInput,
} from '../utils/mosqueLogic';
import { IslamicStarIcon, JakartaMapCard } from './Ornaments';

function ModalShell({
  title,
  subtitle,
  onClose,
  maxWidth = 'max-w-xl',
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092C20]/65 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative w-full ${maxWidth} my-auto max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#114835]/12`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E8EFEA] bg-[#FAF9F4] px-6 py-4 shrink-0">
          <div>
            <h3 className="font-display text-[22px] font-bold text-[#113A2B] leading-snug">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[13px] text-[#52665D] mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#486055] hover:bg-[#114835]/10 hover:text-[#113A2B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. INFAQ ONLINE MODAL                                                      */
/* -------------------------------------------------------------------------- */
const PRESET_AMOUNTS = [50000, 100000, 250000, 500000, 1000000];
const INFAQ_CATEGORIES = [
  'Infaq Operasional',
  'Pembangunan Masjid',
  'Santunan & Sosial',
  'Pendidikan TPA',
];
const PAYMENT_METHODS = [
  'QRIS Masjid Al-Ikhlas',
  'Transfer BSI · 7120-8899-10',
  'Transfer Mandiri · 125-00-0987654-3',
];

export function InfaqModal({
  onClose,
  onSubmitInfaq,
}: {
  onClose: () => void;
  onSubmitInfaq: (tx: TransactionItem) => void;
}) {
  const [amount, setAmount] = useState<number>(100000);
  const [customAmountText, setCustomAmountText] = useState<string>('100000');
  const [donorName, setDonorName] = useState<string>('');
  const [category, setCategory] = useState<string>(INFAQ_CATEGORIES[0]);
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [note, setNote] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedTx, setSubmittedTx] = useState<TransactionItem | null>(null);

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setCustomAmountText(String(val));
    setErrors((prev) => ({ ...prev, amount: '' }));
  };

  const handleCustomChange = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    setCustomAmountText(digits);
    setAmount(digits ? Number.parseInt(digits, 10) : 0);
    setErrors((prev) => ({ ...prev, amount: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInfaqInput({
      donorName,
      amount,
      category,
      paymentMethod,
      note,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const now = new Date();
    const dateFormatted = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newTx: TransactionItem = {
      id: `tx-infaq-${Date.now()}`,
      date: dateFormatted,
      title: `Infaq Online (${category}) — ${donorName.trim()}`,
      category,
      type: 'pemasukan',
      amount,
      donorOrNote: note.trim() || paymentMethod,
    };

    onSubmitInfaq(newTx);
    setSubmittedTx(newTx);
  };

  return (
    <ModalShell
      title="Infaq Online Masjid Al-Ikhlas"
      subtitle="Salurkan infaq terbaik Anda secara amanah dan tercatat langsung dalam laporan transparansi dana."
      onClose={onClose}
    >
      {submittedTx ? (
        <div className="py-4 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3EC] text-[#114835]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-display text-[22px] font-bold text-[#113A2B]">
              Jazakumullahu Khairan Katsiran
            </h4>
            <p className="text-[14px] text-[#455A51] mt-1">
              Infaq Anda telah tercatat dalam Laporan Keuangan Masjid Al-Ikhlas.
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF7EE] border border-[#E2D3AC] p-4 text-left text-[13.5px] space-y-2">
            <div className="flex justify-between">
              <span className="text-[#5A6B62]">Donatur</span>
              <span className="font-semibold text-[#113A2B]">{donorName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5A6B62]">Peruntukan</span>
              <span className="font-semibold text-[#113A2B]">{submittedTx.category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5A6B62]">Metode</span>
              <span className="font-semibold text-[#113A2B]">{paymentMethod}</span>
            </div>
            <div className="flex justify-between border-t border-[#E2D3AC] pt-2">
              <span className="text-[#5A6B62]">Nominal Infaq</span>
              <span className="font-bold text-[#114835] tabular-nums text-[15px]">
                {formatRupiah(submittedTx.amount)}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mosque-btn-gradient inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[14px] font-semibold text-white cursor-pointer"
          >
            Selesai &amp; Lihat Pembaruan Saldo
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Preset Nominals */}
          <div>
            <span className="block text-[13px] font-semibold text-[#1C382D] mb-2">
              Pilih Nominal Infaq
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {PRESET_AMOUNTS.map((val) => {
                const selected = amount === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleSelectPreset(val)}
                    className={`rounded-xl border px-2 py-2 text-[12.5px] font-semibold tabular-nums transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#114835] bg-[#114835] text-white'
                        : 'border-[#D4DFD8] bg-white text-[#1C382D] hover:bg-[#F3F8F4]'
                    }`}
                  >
                    {val >= 1000000 ? '1 Juta' : `${val / 1000} rb`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Nominal */}
          <div>
            <label
              htmlFor="infaq-nominal"
              className="block text-[13px] font-semibold text-[#1C382D] mb-1.5"
            >
              Atau Masukkan Nominal Lain (Rp)
            </label>
            <input
              id="infaq-nominal"
              type="text"
              inputMode="numeric"
              value={customAmountText}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="Contoh: 150000"
              className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[14px] font-semibold text-[#113A2B] tabular-nums focus:border-[#114835] focus:outline-none"
            />
            {errors.amount && (
              <p className="mt-1 text-[12px] text-red-700">{errors.amount}</p>
            )}
          </div>

          {/* Donor Name */}
          <div>
            <label
              htmlFor="infaq-donor"
              className="block text-[13px] font-semibold text-[#1C382D] mb-1.5"
            >
              Nama Donatur
            </label>
            <input
              id="infaq-donor"
              type="text"
              value={donorName}
              onChange={(e) => {
                setDonorName(e.target.value);
                setErrors((prev) => ({ ...prev, donorName: '' }));
              }}
              placeholder="Nama lengkap atau tulis Hamba Allah"
              className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[14px] text-[#113A2B] focus:border-[#114835] focus:outline-none"
            />
            {errors.donorName && (
              <p className="mt-1 text-[12px] text-red-700">{errors.donorName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="infaq-category"
                className="block text-[13px] font-semibold text-[#1C382D] mb-1.5"
              >
                Peruntukan Dana
              </label>
              <select
                id="infaq-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#CBD8D0] bg-white px-3 py-2.5 text-[13.5px] text-[#113A2B] focus:border-[#114835] focus:outline-none"
              >
                {INFAQ_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="infaq-method"
                className="block text-[13px] font-semibold text-[#1C382D] mb-1.5"
              >
                Metode Pembayaran
              </label>
              <select
                id="infaq-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-[#CBD8D0] bg-white px-3 py-2.5 text-[13.5px] text-[#113A2B] focus:border-[#114835] focus:outline-none"
              >
                {PAYMENT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="infaq-note"
              className="block text-[13px] font-semibold text-[#1C382D] mb-1.5"
            >
              Doa atau Catatan (Opsional)
            </label>
            <input
              id="infaq-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Semoga menjadi amal jariyah untuk keluarga"
              className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[13.5px] text-[#113A2B] focus:border-[#114835] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#E8EFEA] pt-4">
            <div>
              <span className="block text-[12px] text-[#576C63]">Total Infaq</span>
              <span className="text-[19px] font-bold text-[#114835] tabular-nums">
                {formatRupiah(amount)}
              </span>
            </div>
            <button
              type="submit"
              className="gold-btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white cursor-pointer"
            >
              <HandHeart className="w-4 h-4" />
              <span>Konfirmasi Infaq</span>
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. JADWAL SHOLAT MODAL                                                     */
/* -------------------------------------------------------------------------- */
export function PrayerScheduleModal({ onClose }: { onClose: () => void }) {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const upcoming = getNextPrayer(JAKARTA_PRAYER_TIMES, nowMinutes);
  const dateLabel = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <ModalShell
      title="Jadwal Sholat — Jakarta Timur"
      subtitle={`${dateLabel} · Masjid Al-Ikhlas, Jl. Melati No. 10`}
      onClose={onClose}
    >
      <div className="space-y-5">
        {/* Highlight Next Prayer Banner */}
        <div className="mosque-geo-pattern-dark rounded-2xl p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#E8CB80] mb-1">
              <Clock className="w-4 h-4" />
              <span>
                Waktu Sholat Berikutnya {upcoming.isTomorrow ? '(Besok)' : ''}
              </span>
            </div>
            <div className="font-display text-[28px] font-bold leading-none">
              {upcoming.next.name} ·{' '}
              <span className="tabular-nums">{upcoming.next.time} WIB</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/12 border border-white/18 px-4 py-2 text-[13px] font-semibold text-[#FAF7EE] whitespace-nowrap">
            {formatCountdown(upcoming.minutesRemaining)}
          </div>
        </div>

        {/* Prayer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {JAKARTA_PRAYER_TIMES.map((prayer) => {
            const isNext = prayer.id === upcoming.next.id;
            return (
              <div
                key={prayer.id}
                className={`rounded-xl border p-3.5 text-center transition-colors ${
                  isNext
                    ? 'border-[#114835] bg-[#EAF3EC] shadow-xs'
                    : 'border-[#E2EAE5] bg-white'
                }`}
              >
                <span className="block text-[12.5px] font-medium text-[#54685F] mb-1">
                  {prayer.name}
                </span>
                <span
                  className={`block text-[19px] font-bold tabular-nums ${
                    isNext ? 'text-[#114835]' : 'text-[#1A352A]'
                  }`}
                >
                  {prayer.time}
                </span>
                <span className="block text-[11px] text-[#70857C]">WIB</span>
              </div>
            );
          })}
        </div>

        {/* Khutbah Jumat Info */}
        <div className="rounded-xl bg-[#FAF7EE] border border-[#E5D7B4] p-4 text-[13.5px] text-[#354B41]">
          <div className="flex items-center gap-2 font-bold text-[#113A2B] mb-1">
            <CalendarDays className="w-4 h-4 text-[#9F792C]" />
            <span>Jadwal Khutbah Jumat Pekan Ini</span>
          </div>
          <p>
            Khatib &amp; Imam: <strong>Dr. KH. Zainuddin Malik</strong> · Tema:{' '}
            <em>“Memakmurkan Masjid sebagai Cahaya Peradaban Umat”</em> · Mulai
            12.03 WIB.
          </p>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. TENTANG MASJID DETAIL MODAL                                             */
/* -------------------------------------------------------------------------- */
export function AboutDetailModal({
  onClose,
  onOpenInfaq,
}: {
  onClose: () => void;
  onOpenInfaq: () => void;
}) {
  return (
    <ModalShell
      title="Profil & Sejarah Masjid Al-Ikhlas"
      subtitle={`Berdiri sejak ${DKM_INFO.establishedYear} · Kapasitas ${DKM_INFO.capacity}`}
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="aspect-[16/8.5] overflow-hidden rounded-xl bg-[#EAF3EC]">
          <img
            src={MOSQUE_IMAGES.interior}
            alt="Ruang utama Masjid Al-Ikhlas"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <p className="text-[14.5px] leading-[1.7] text-[#354B41]">
          Masjid Al-Ikhlas didirikan atas gotong royong warga Jakarta Timur pada
          tahun {DKM_INFO.establishedYear}. Seiring pertumbuhan jamaah, masjid
          ini berkembang menjadi pusat peribadatan, pendidikan Al-Qur’an anak
          (TPA), kajian keislaman rutin, serta baitul maal yang menyalurkan
          santunan sosial secara transparan bagi masyarakat sekitar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F4F9F5] border border-[#DCE8E0] p-4">
            <h4 className="font-bold text-[14.5px] text-[#113A2B] mb-2.5 flex items-center gap-2">
              <IslamicStarIcon className="w-4 h-4" />
              <span>Fasilitas Masjid</span>
            </h4>
            <ul className="space-y-1.5 text-[13px] text-[#394F45]">
              {DKM_INFO.facilities.map((fac) => (
                <li key={fac} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#114835] shrink-0 mt-0.5" />
                  <span>{fac}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#FAF7EE] border border-[#E5D7B4] p-4 space-y-3">
            <h4 className="font-bold text-[14.5px] text-[#113A2B]">
              Pengurus DKM Periode 2024–2027
            </h4>
            <div className="space-y-2 text-[13px] text-[#394F45]">
              <div>
                <span className="block text-[11.5px] text-[#7A6B4A]">
                  Ketua Umum DKM
                </span>
                <strong>{DKM_INFO.chairperson}</strong>
              </div>
              <div>
                <span className="block text-[11.5px] text-[#7A6B4A]">
                  Imam Rawatib &amp; Bidang Ibadah
                </span>
                <strong>H. Muhammad Ridwan</strong>
              </div>
              <div>
                <span className="block text-[11.5px] text-[#7A6B4A]">
                  Bendahara &amp; Transparansi Dana
                </span>
                <strong>Ir. H. Suryanto Pratama</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInfaq();
              }}
              className="gold-btn-gradient w-full rounded-full py-2 text-[13px] font-semibold text-white cursor-pointer"
            >
              Dukung Kemakmuran Masjid
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. KEGIATAN & PROGRAM DETAIL MODAL                                         */
/* -------------------------------------------------------------------------- */
export function ProgramsModal({
  programs,
  selectedProgram,
  onSelectProgram,
  onRegisterParticipant,
  onClose,
}: {
  programs: ProgramItem[];
  selectedProgram: ProgramItem | null;
  onSelectProgram: (program: ProgramItem | null) => void;
  onRegisterParticipant: (programId: string) => void;
  onClose: () => void;
}) {
  const [filter, setFilter] = useState<string>('Semua');
  const [participantName, setParticipantName] = useState('');
  const [participantPhone, setParticipantPhone] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  const categories = ['Semua', 'Ibadah', 'Dakwah', 'Pendidikan', 'Sosial'];
  const filtered =
    filter === 'Semua'
      ? programs
      : programs.filter((p) => p.category === filter);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProgram) return;
    if (!participantName.trim() || participantPhone.trim().length < 8) {
      setRegError('Mohon isi nama lengkap dan nomor WhatsApp aktif.');
      return;
    }
    setRegError('');
    onRegisterParticipant(selectedProgram.id);
    setRegSuccess(
      `Pendaftaran ${participantName.trim()} untuk ${selectedProgram.title} berhasil dicatat.`
    );
    setParticipantName('');
    setParticipantPhone('');
  };

  if (selectedProgram) {
    return (
      <ModalShell
        title={selectedProgram.title}
        subtitle={`${selectedProgram.category} · ${selectedProgram.schedule}`}
        onClose={onClose}
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <div className="aspect-[16/9] overflow-hidden rounded-xl bg-[#EAF3EC]">
            <img
              src={selectedProgram.image}
              alt={selectedProgram.title}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${selectedProgram.imagePosition}`}
            />
          </div>

          <p className="text-[14.5px] leading-[1.65] text-[#354B41]">
            {selectedProgram.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#F4F8F5] border border-[#DFE9E2] p-4 text-[13px]">
            <div>
              <span className="text-[#5C7067] block">Jadwal Rutin</span>
              <strong className="text-[#113A2B]">{selectedProgram.schedule}</strong>
            </div>
            <div>
              <span className="text-[#5C7067] block">Lokasi</span>
              <strong className="text-[#113A2B]">{selectedProgram.location}</strong>
            </div>
            <div>
              <span className="text-[#5C7067] block">Pembina / Koordinator</span>
              <strong className="text-[#113A2B]">
                {selectedProgram.coordinator}
              </strong>
            </div>
            <div>
              <span className="text-[#5C7067] block">Jamaah Terdaftar</span>
              <strong className="text-[#114835] inline-flex items-center gap-1 tabular-nums">
                <Users className="w-3.5 h-3.5" />
                {selectedProgram.participantsCount} Jamaah
              </strong>
            </div>
          </div>

          {/* Registration Form */}
          <form
            onSubmit={handleRegister}
            className="rounded-xl bg-[#FAF7EE] border border-[#E5D7B4] p-4 space-y-3"
          >
            <h4 className="text-[14px] font-bold text-[#113A2B]">
              Daftar Mengikuti Kegiatan Ini
            </h4>
            {regSuccess ? (
              <div className="flex items-start gap-2 rounded-lg bg-[#EAF3EC] p-3 text-[13px] text-[#114835] font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{regSuccess}</span>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={participantName}
                    onChange={(e) => setParticipantName(e.target.value)}
                    placeholder="Nama Lengkap"
                    aria-label="Nama Lengkap Peserta"
                    className="rounded-lg border border-[#D4C7A3] bg-white px-3 py-2 text-[13.5px] focus:border-[#114835] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={participantPhone}
                    onChange={(e) => setParticipantPhone(e.target.value)}
                    placeholder="No. WhatsApp (mis. 0812...)"
                    aria-label="Nomor WhatsApp Peserta"
                    className="rounded-lg border border-[#D4C7A3] bg-white px-3 py-2 text-[13.5px] focus:border-[#114835] focus:outline-none"
                  />
                </div>
                {regError && <p className="text-[12px] text-red-700">{regError}</p>}
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setRegSuccess(null);
                      onSelectProgram(null);
                    }}
                    className="text-[13px] font-semibold text-[#114835] hover:underline cursor-pointer"
                  >
                    ← Lihat semua kegiatan
                  </button>
                  <button
                    type="submit"
                    className="mosque-btn-gradient rounded-full px-5 py-2 text-[13px] font-semibold text-white cursor-pointer"
                  >
                    Daftar Sekarang
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell
      title="Semua Program & Kegiatan Masjid"
      subtitle="Pilih program untuk melihat jadwal lengkap dan pendaftaran jamaah"
      onClose={onClose}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#114835] text-white'
                  : 'bg-[#F0F5F1] text-[#2A4439] hover:bg-[#E1ECE4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((prog) => (
            <button
              key={prog.id}
              type="button"
              onClick={() => {
                setRegSuccess(null);
                onSelectProgram(prog);
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DFE8E2] bg-white text-left hover:border-[#114835]/40 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF3EC]">
                <img
                  src={prog.image}
                  alt={prog.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${prog.imagePosition} group-hover:scale-105 transition-transform duration-300`}
                />
              </div>
              <div className="p-4">
                <div className="text-[12px] font-semibold text-[#9F792C] mb-0.5">
                  {prog.category} · {prog.participantsCount} Jamaah
                </div>
                <h4 className="font-bold text-[16px] text-[#113A2B] mb-1">
                  {prog.title}
                </h4>
                <p className="text-[12.5px] text-[#52665D] mb-2">
                  {prog.schedule}
                </p>
                <p className="text-[13px] text-[#3F554C] line-clamp-2">
                  {prog.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. GALERI & LIGHTBOX MODAL                                                 */
/* -------------------------------------------------------------------------- */
export function GalleryModal({
  items,
  activeItem,
  onSelectItem,
  onClose,
}: {
  items: GalleryItem[];
  activeItem: GalleryItem | null;
  onSelectItem: (item: GalleryItem | null) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'Semua' | 'Foto' | 'Video'>('Semua');
  const filtered =
    tab === 'Semua' ? items : items.filter((item) => item.category === tab);

  if (activeItem) {
    const idx = items.findIndex((i) => i.id === activeItem.id);
    const goPrev = () =>
      onSelectItem(items[(idx - 1 + items.length) % items.length]);
    const goNext = () => onSelectItem(items[(idx + 1) % items.length]);

    return (
      <ModalShell
        title={activeItem.title}
        subtitle={`${activeItem.category} · ${activeItem.date}${
          activeItem.duration ? ` · Durasi ${activeItem.duration}` : ''
        }`}
        onClose={onClose}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0D3A2A]">
            <img
              src={activeItem.image}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${activeItem.imageClassName}`}
            />
            {activeItem.category === 'Video' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                <div className="flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-[13.5px] font-semibold text-[#113A2B] shadow-lg">
                  <Play className="w-4 h-4 fill-[#114835] text-[#114835]" />
                  <span>Dokumentasi Video · {activeItem.duration}</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-[14.5px] leading-relaxed text-[#354B41]">
            {activeItem.caption}
          </p>

          <div className="flex items-center justify-between border-t border-[#E6EEE9] pt-4">
            <button
              type="button"
              onClick={() => onSelectItem(null)}
              className="text-[13.5px] font-semibold text-[#114835] hover:underline cursor-pointer"
            >
              ← Kembali ke Semua Galeri
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto sebelumnya"
                className="inline-flex items-center gap-1 rounded-full border border-[#C9D7CF] px-3.5 py-1.5 text-[13px] font-semibold text-[#114835] hover:bg-[#F3F8F4] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto berikutnya"
                className="inline-flex items-center gap-1 rounded-full border border-[#C9D7CF] px-3.5 py-1.5 text-[13px] font-semibold text-[#114835] hover:bg-[#F3F8F4] cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell
      title="Galeri Dokumentasi Masjid Al-Ikhlas"
      subtitle="Arsip foto dan video kegiatan ibadah, pendidikan TPA, serta bakti sosial umat"
      onClose={onClose}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          {(['Semua', 'Foto', 'Video'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                tab === t
                  ? 'bg-[#114835] text-white'
                  : 'bg-[#F0F5F1] text-[#2A4439] hover:bg-[#E1ECE4]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="group overflow-hidden rounded-xl border border-[#E0E9E3] bg-white text-left hover:shadow-md transition-all cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAF3EC]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${item.imageClassName} group-hover:scale-105 transition-transform duration-300`}
                />
                {item.category === 'Video' && (
                  <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0E3E2E]/85 text-white">
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  </span>
                )}
              </div>
              <div className="p-3">
                <span className="block text-[11.5px] font-medium text-[#7C693D] mb-0.5">
                  {item.category} · {item.date}
                </span>
                <h4 className="text-[13.5px] font-bold text-[#113A2B] line-clamp-1">
                  {item.title}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. LAPORAN KEUANGAN LENGKAP MODAL                                          */
/* -------------------------------------------------------------------------- */
export function FinanceReportModal({
  transactions,
  onClose,
  onOpenInfaq,
}: {
  transactions: TransactionItem[];
  onClose: () => void;
  onOpenInfaq: () => void;
}) {
  const [filterType, setFilterType] = useState<'semua' | 'pemasukan' | 'pengeluaran'>(
    'semua'
  );
  const summary = useMemo(
    () => calculateFinancialSummary(transactions),
    [transactions]
  );

  const visibleTx =
    filterType === 'semua'
      ? transactions
      : transactions.filter((t) => t.type === filterType);

  const handleDownloadCsv = () => {
    const csv = generateFinanceCsv(transactions);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan-keuangan-masjid-al-ikhlas.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModalShell
      title="Laporan Keuangan Masjid Al-Ikhlas"
      subtitle="Rekapitulasi pemasukan, pengeluaran, dan saldo kas periode berjalan secara transparan"
      onClose={onClose}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        {/* Top Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#FAF7EE] border border-[#E5D7B4] p-4">
            <span className="block text-[12px] font-medium text-[#6B5A34]">
              Total Pemasukan
            </span>
            <span className="block text-[19px] font-bold text-[#113A2B] tabular-nums mt-0.5">
              {formatRupiah(summary.pemasukan)}
            </span>
          </div>
          <div className="rounded-xl bg-[#F4F8F5] border border-[#DCE8E0] p-4">
            <span className="block text-[12px] font-medium text-[#52665D]">
              Total Pengeluaran
            </span>
            <span className="block text-[19px] font-bold text-[#113A2B] tabular-nums mt-0.5">
              {formatRupiah(summary.pengeluaran)}
            </span>
          </div>
          <div className="rounded-xl bg-[#0F4432] p-4 text-white">
            <span className="block text-[12px] font-medium text-[#CBE0D6]">
              Saldo Kas Akhir
            </span>
            <span className="block text-[19px] font-bold text-[#E8CB80] tabular-nums mt-0.5">
              {formatRupiah(summary.saldoAkhir)}
            </span>
          </div>
        </div>

        {/* Filter & Export Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'semua', label: 'Semua Mutasi' },
                { id: 'pemasukan', label: 'Pemasukan' },
                { id: 'pengeluaran', label: 'Pengeluaran' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-[#114835] text-white'
                    : 'bg-[#EFF4F0] text-[#2A4439] hover:bg-[#E1ECE4]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6D5CC] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#114835] hover:bg-[#F3F8F4] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh CSV</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInfaq();
              }}
              className="gold-btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-white cursor-pointer"
            >
              <HandHeart className="w-3.5 h-3.5" />
              <span>Infaq Sekarang</span>
            </button>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="overflow-x-auto rounded-xl border border-[#E2EAE5]">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-[#F5F8F6] text-[#455B51] border-b border-[#E2EAE5]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Tanggal</th>
                <th className="px-4 py-2.5 font-semibold">Keterangan</th>
                <th className="px-4 py-2.5 font-semibold">Kategori</th>
                <th className="px-4 py-2.5 font-semibold text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECF2EE]">
              {visibleTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#FAFBF9]">
                  <td className="px-4 py-3 text-[#54685F] whitespace-nowrap tabular-nums">
                    {tx.date}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#16362A]">
                    <div>{tx.title}</div>
                    {tx.donorOrNote && (
                      <div className="text-[11.5px] text-[#6A7E75]">
                        {tx.donorOrNote}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#485E54] whitespace-nowrap">
                    {tx.category}
                  </td>
                  <td
                    className={`px-4 py-3 font-bold text-right whitespace-nowrap tabular-nums ${
                      tx.type === 'pemasukan'
                        ? 'text-[#156C43]'
                        : 'text-[#A04032]'
                    }`}
                  >
                    <span className="inline-flex items-center justify-end gap-1">
                      {tx.type === 'pemasukan' ? (
                        <ArrowDownLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                      {tx.type === 'pemasukan' ? '+' : '-'}
                      {formatRupiah(tx.amount)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. LOKASI & KONTAK MODAL                                                   */
/* -------------------------------------------------------------------------- */
export function LocationContactModal({
  initialTab,
  onClose,
}: {
  initialTab: 'lokasi' | 'kontak';
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'lokasi' | 'kontak'>(initialTab);
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(DKM_INFO.address).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !senderName.trim() ||
      !senderEmail.includes('@') ||
      message.trim().length < 5
    ) {
      setFormError('Mohon lengkapi nama, email valid, dan isi pesan Anda.');
      return;
    }
    setFormError('');
    setSent(true);
  };

  return (
    <ModalShell
      title={tab === 'lokasi' ? 'Lokasi Masjid Al-Ikhlas' : 'Hubungi Pengurus DKM'}
      subtitle="Jl. Melati No. 10, Jakarta Timur · Buka setiap hari 04.00 – 22.00 WIB"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2 border-b border-[#E6EEE9] pb-3">
          <button
            type="button"
            onClick={() => setTab('lokasi')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
              tab === 'lokasi'
                ? 'bg-[#114835] text-white'
                : 'bg-[#EFF4F0] text-[#2A4439]'
            }`}
          >
            Peta &amp; Alamat
          </button>
          <button
            type="button"
            onClick={() => setTab('kontak')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
              tab === 'kontak'
                ? 'bg-[#114835] text-white'
                : 'bg-[#EFF4F0] text-[#2A4439]'
            }`}
          >
            Kirim Pesan
          </button>
        </div>

        {tab === 'lokasi' ? (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-[#DCE6E0]">
              <JakartaMapCard onClick={handleCopyAddress} />
            </div>

            <div className="rounded-xl bg-[#F4F8F5] border border-[#DFE9E2] p-4 space-y-2.5 text-[13.5px]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#114835] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#113A2B] block">Alamat Lengkap</strong>
                  <span className="text-[#3E554B]">{DKM_INFO.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#114835] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#113A2B] block">Sekretariat &amp; WhatsApp</strong>
                  <span className="text-[#3E554B]">{DKM_INFO.phone}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#114835] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#113A2B] block">Email Resmi</strong>
                  <span className="text-[#3E554B]">{DKM_INFO.email}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="mosque-btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Alamat Tersalin' : 'Salin Alamat Masjid'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('kontak')}
                className="rounded-full border border-[#C6D5CC] px-5 py-2.5 text-[13.5px] font-semibold text-[#114835] hover:bg-[#F3F8F4] cursor-pointer"
              >
                Hubungi Sekretariat
              </button>
            </div>
          </div>
        ) : sent ? (
          <div className="py-5 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF3EC] text-[#114835]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="font-display text-[20px] font-bold text-[#113A2B]">
              Pesan Anda Telah Diterima
            </h4>
            <p className="text-[13.5px] text-[#455A51]">
              Terima kasih, {senderName}. Pengurus Sekretariat Masjid Al-Ikhlas akan
              menghubungi Anda melalui {senderEmail}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mosque-btn-gradient rounded-full px-5 py-2 text-[13.5px] font-semibold text-white cursor-pointer"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="space-y-3.5" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[13px] font-semibold text-[#1C382D] mb-1"
              >
                Nama Lengkap
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[14px] focus:border-[#114835] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block text-[13px] font-semibold text-[#1C382D] mb-1"
              >
                Alamat Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[14px] focus:border-[#114835] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-msg"
                className="block text-[13px] font-semibold text-[#1C382D] mb-1"
              >
                Pesan / Pertanyaan
              </label>
              <textarea
                id="contact-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pertanyaan seputar jadwal kajian, TPA, atau layanan masjid..."
                className="w-full rounded-xl border border-[#CBD8D0] px-3.5 py-2.5 text-[14px] focus:border-[#114835] focus:outline-none"
              />
            </div>
            {formError && <p className="text-[12px] text-red-700">{formError}</p>}
            <button
              type="submit"
              className="mosque-btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pesan</span>
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. SEARCH MODAL                                                            */
/* -------------------------------------------------------------------------- */
export function SearchModal({
  programs,
  gallery,
  transactions,
  onSelectProgram,
  onSelectGallery,
  onOpenFinance,
  onClose,
}: {
  programs: ProgramItem[];
  gallery: GalleryItem[];
  transactions: TransactionItem[];
  onSelectProgram: (p: ProgramItem) => void;
  onSelectGallery: (g: GalleryItem) => void;
  onOpenFinance: () => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const results = useMemo(
    () => searchMosqueContent(query, programs, gallery, transactions),
    [query, programs, gallery, transactions]
  );

  return (
    <ModalShell
      title="Pencarian Masjid Al-Ikhlas"
      subtitle="Cari program kajian, TPA, dokumentasi galeri, atau laporan keuangan"
      onClose={onClose}
    >
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4.5 h-4.5 text-[#5D7369] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik kata kunci: Kajian, TPA, Santunan, Infaq..."
            aria-label="Kata kunci pencarian"
            className="w-full rounded-xl border border-[#C6D5CC] pl-10 pr-4 py-2.5 text-[14px] text-[#113A2B] focus:border-[#114835] focus:outline-none"
          />
        </div>

        {!query.trim() ? (
          <div className="space-y-2">
            <span className="block text-[12px] font-semibold text-[#667B71]">
              Pencarian Populer
            </span>
            <div className="flex flex-wrap gap-2">
              {['Kajian', 'TPA', 'Santunan', 'Sholat', 'Wakaf'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full bg-[#EFF5F0] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#114835] hover:bg-[#DFECE2] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <p className="py-6 text-center text-[14px] text-[#5B7066]">
            Tidak ditemukan hasil untuk “{query}”. Coba kata kunci lain seperti
            Kajian, TPA, atau Infaq.
          </p>
        ) : (
          <ul className="divide-y divide-[#EAF0EC] rounded-xl border border-[#E2EAE5] overflow-hidden">
            {results.map((res) => (
              <li key={res.id}>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (res.type === 'program') {
                      const found = programs.find((p) => p.id === res.refId);
                      if (found) onSelectProgram(found);
                    } else if (res.type === 'galeri') {
                      const found = gallery.find((g) => g.id === res.refId);
                      if (found) onSelectGallery(found);
                    } else {
                      onOpenFinance();
                    }
                  }}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#F4F8F5] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-[14px] font-semibold text-[#113A2B]">
                      {res.title}
                    </div>
                    <div className="text-[12px] text-[#5B7066]">{res.subtitle}</div>
                  </div>
                  <span className="text-[11.5px] font-semibold uppercase tracking-wide text-[#9F792C] shrink-0">
                    {res.type}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ModalShell>
  );
}
