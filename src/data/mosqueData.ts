import {
  GalleryItem,
  PrayerTime,
  ProgramItem,
  TransactionItem,
} from '../utils/mosqueLogic';

export const MOSQUE_IMAGES = {
  hero: '/src/assets/images/hero_masjid_al_ikhlas_1796095917912.jpg',
  interior: '/src/assets/images/interior_masjid_hall_1796095919600.jpg',
  kajian: '/src/assets/images/program_kajian_rutin_1796095920235.jpg',
  tpa: '/src/assets/images/program_tpa_anak_1796095920850.jpg',
  santunan: '/src/assets/images/program_santunan_sosial_1796095922338.jpg',
  jamaahDakwah: '/src/assets/images/program_jamaah_dakwah_1796095924369.jpg',
} as const;

export const INITIAL_PROGRAMS: ProgramItem[] = [
  {
    id: 'kajian-rutin',
    title: 'Kajian Rutin Islam',
    shortTitle: 'Kajian Rutin\nIslam',
    category: 'Dakwah',
    schedule: 'Setiap Selasa & Jumat, Ba’da Maghrib',
    location: 'Ruang Ibadah Utama Lt. 1',
    coordinator: 'Ust. H. Ahmad Fauzi, Lc., M.A.',
    description:
      'Kajian tematik tafsir Al-Qur’an, fiqih ibadah sehari-hari, serta sirah nabawiyah yang terbuka untuk seluruh jamaah bapak-bapak, ibu-ibu, dan remaja masjid.',
    image: MOSQUE_IMAGES.kajian,
    imagePosition: 'object-center',
    iconKey: 'book',
    participantsCount: 145,
  },
  {
    id: 'tpa-pendidikan',
    title: 'TPA & Pendidikan Anak',
    shortTitle: 'TPA & Pendidikan\nAnak',
    category: 'Pendidikan',
    schedule: 'Senin – Jumat, 15.30 – 17.30 WIB',
    location: 'Gedung Pendidikan & Ruang TPA',
    coordinator: 'Ustadzah Hj. Siti Rahmawati, S.Pd.I',
    description:
      'Pembinaan baca tulis Al-Qur’an metode tilawati, hafalan juz 30, praktik wudhu dan sholat, serta penanaman adab Islami bagi santri usia 6–12 tahun.',
    image: MOSQUE_IMAGES.tpa,
    imagePosition: 'object-center',
    iconKey: 'users',
    participantsCount: 112,
  },
  {
    id: 'sholat-berjamaah',
    title: 'Sholat Berjamaah',
    shortTitle: 'Sholat Berjamaah',
    category: 'Ibadah',
    schedule: 'Setiap Hari, 5 Waktu & Sholat Jumat',
    location: 'Aula Utama Masjid Al-Ikhlas',
    coordinator: 'H. Muhammad Ridwan (Imam Rawatib)',
    description:
      'Penyelenggaraan sholat fardhu lima waktu secara berjamaah dengan imam rawatib tetap, qiyamul lail pekanan, serta pembinaan muadzin dan petugas shaf.',
    image: MOSQUE_IMAGES.interior,
    imagePosition: 'object-[50%_78%]',
    iconKey: 'prayer',
    participantsCount: 480,
  },
  {
    id: 'santunan-sosial',
    title: 'Santunan & Sosial',
    shortTitle: 'Santunan &\nSosial',
    category: 'Sosial',
    schedule: 'Pekan ke-4 Setiap Bulan & Jumat Berkah',
    location: 'Pelataran & Sekretariat Baitul Maal',
    coordinator: 'Bpk. Hendra Kusuma (Bidang Sosial)',
    description:
      'Penyaluran santunan anak yatim dan dhuafa, paket sembako berkala, layanan ambulans umat gratis, serta program Jumat Berkah bagi masyarakat sekitar Jakarta Timur.',
    image: MOSQUE_IMAGES.santunan,
    imagePosition: 'object-center',
    iconKey: 'heart',
    participantsCount: 210,
  },
  {
    id: 'seminar-dakwah',
    title: 'Seminar & Dakwah',
    shortTitle: 'Seminar &\nDakwah',
    category: 'Dakwah',
    schedule: 'Ahad Pekan ke-2, 08.30 – 11.30 WIB',
    location: 'Aula Serbaguna Masjid Al-Ikhlas',
    coordinator: 'Dr. KH. Zainuddin Malik',
    description:
      'Tabligh akbar, seminar keluarga sakinah, dialog kepemudaan Islam, dan peringatan hari besar Islam dengan menghadirkan narasumber ulama dan cendekiawan nasional.',
    image: MOSQUE_IMAGES.jamaahDakwah,
    imagePosition: 'object-[92%_38%]',
    iconKey: 'mic',
    participantsCount: 320,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-eksterior',
    title: 'Arsitektur Utama Masjid Al-Ikhlas',
    category: 'Foto',
    date: '14 Februari 2025',
    caption:
      'Tampak depan Masjid Al-Ikhlas Jakarta Timur dengan kubah hijau zamrud, dua menara simetris, dan taman halaman yang teduh menyambut jamaah.',
    image: MOSQUE_IMAGES.hero,
    imageClassName: 'object-[70%_48%] scale-[1.42]',
  },
  {
    id: 'gal-sholat-utama',
    title: 'Sholat Berjamaah di Aula Utama',
    category: 'Foto',
    date: '21 Februari 2025',
    caption:
      'Suasana khusyuk jamaah menunaikan sholat berjamaah di ruang ibadah utama dengan pencahayaan alami dan karpet saf yang nyaman.',
    image: MOSQUE_IMAGES.interior,
    imageClassName: 'object-center',
  },
  {
    id: 'gal-tpa-santri',
    title: 'Pembelajaran Al-Qur’an Santri TPA',
    category: 'Foto',
    date: '26 Februari 2025',
    caption:
      'Semangat para santri cilik TPA Masjid Al-Ikhlas mengikuti kelas tahsin dan hafalan surat pendek bersama para ustadzah pembimbing.',
    image: MOSQUE_IMAGES.tpa,
    imageClassName: 'object-[68%_45%] scale-[1.08]',
  },
  {
    id: 'gal-tausiyah-mimbar',
    title: 'Tausiyah & Tabligh Akbar Ahad Pagi',
    category: 'Video',
    date: '2 Maret 2025',
    duration: '18:45',
    caption:
      'Dokumentasi tausiyah penguatan ukhuwah Islamiyah dan manajemen keluarga sakinah dari mimbar utama Masjid Al-Ikhlas.',
    image: MOSQUE_IMAGES.jamaahDakwah,
    imageClassName: 'object-[92%_35%] scale-[1.12]',
  },
  {
    id: 'gal-kajian-halaqah',
    title: 'Halaqah Tafsir Ba’da Maghrib',
    category: 'Foto',
    date: '5 Maret 2025',
    caption:
      'Jamaah berdiskusi bersama ustadz dalam halaqah tafsir Al-Qur’an rutin setiap malam Rabu dan malam Sabtu.',
    image: MOSQUE_IMAGES.kajian,
    imageClassName: 'object-center',
  },
  {
    id: 'gal-infaq-jumat',
    title: 'Gerakan Infaq & Santunan Umat',
    category: 'Video',
    date: '7 Maret 2025',
    duration: '06:20',
    caption:
      'Partisipasi aktif jamaah dalam menghimpun dana sosial melalui kotak infaq dan layanan infaq digital untuk santunan yatim & dhuafa.',
    image: MOSQUE_IMAGES.santunan,
    imageClassName: 'object-center',
  },
];

// Totals carefully balanced to match the exact figures shown in the reference:
// Pemasukan: Rp 125.500.000
// Pengeluaran: Rp 98.750.000
// Saldo Akhir: Rp 26.750.000
export const INITIAL_TRANSACTIONS: TransactionItem[] = [
const STORAGE_KEY_TX = 'masjid_al_ikhlas_transactions_v2';  
  {
    id: 'tx-1',
    date: '07 Mar 2025',
    title: 'Infaq Kotak Jumat Pekan I',
    category: 'Infaq Operasional',
    type: 'pemasukan',
    amount: 24500000,
    donorOrNote: 'Jamaah Sholat Jumat',
  },
  {
    id: 'tx-2',
    date: '05 Mar 2025',
    title: 'Wakaf & Infaq Pembangunan Kubah & Selasar',
    category: 'Pembangunan Masjid',
    type: 'pemasukan',
    amount: 52000000,
    donorOrNote: 'Donatur Tetap & Jamaah',
  },
  {
    id: 'tx-3',
    date: '03 Mar 2025',
    title: 'Donasi Program Santunan Yatim & Dhuafa',
    category: 'Santunan & Sosial',
    type: 'pemasukan',
    amount: 31500000,
    donorOrNote: 'Hamba Allah & Majelis Taklim',
  },
  {
    id: 'tx-4',
    date: '01 Mar 2025',
    title: 'Infaq Pendidikan TPA & Beasiswa Santri',
    category: 'Pendidikan TPA',
    type: 'pemasukan',
    amount: 17500000,
    donorOrNote: 'Wali Santri & Donatur',
  },
  {
    id: 'tx-5',
    date: '06 Mar 2025',
    title: 'Penyaluran Santunan 85 Anak Yatim & Paket Sembako',
    category: 'Santunan & Sosial',
    type: 'pengeluaran',
    amount: 28500000,
    donorOrNote: 'Bidang Sosial DKM',
  },
  {
    id: 'tx-6',
    date: '04 Mar 2025',
    title: 'Pemeliharaan Gedung, AC Sentral & Kebersihan',
    category: 'Pemeliharaan Fasilitas',
    type: 'pengeluaran',
    amount: 34250000,
    donorOrNote: 'Bidang Sarana & Prasarana',
  },
  {
    id: 'tx-7',
    date: '02 Mar 2025',
    title: 'Operasional TPA, Honor Pengajar & Kitab Santri',
    category: 'Pendidikan TPA',
    type: 'pengeluaran',
    amount: 19500000,
    donorOrNote: 'Bidang Pendidikan',
  },
  {
    id: 'tx-8',
    date: '01 Mar 2025',
    title: 'Listrik, Air, Sound System & Honor Imam/Marbot',
    category: 'Operasional Masjid',
    type: 'pengeluaran',
    amount: 16500000,
    donorOrNote: 'Sekretariat DKM',
  },
  {
    id: 'tx-9',
    date: '02 Mar 2025',
    title: 'Semen, Herbel, Pasir',
    category: 'Operasional Masjid',
    type: 'pengeluaran',
    amount: 10000000,
    donorOrNote: 'Sekretariat DKM',
  },
];

export const JAKARTA_PRAYER_TIMES: PrayerTime[] = [
  { id: 'imsak', name: 'Imsak', time: '04:31', isMain: false },
  { id: 'subuh', name: 'Subuh', time: '04:41', isMain: true },
  { id: 'terbit', name: 'Terbit', time: '05:54', isMain: false },
  { id: 'dhuha', name: 'Dhuha', time: '06:21', isMain: false },
  { id: 'dzuhur', name: 'Dzuhur', time: '12:03', isMain: true },
  { id: 'ashar', name: 'Ashar', time: '15:11', isMain: true },
  { id: 'maghrib', name: 'Maghrib', time: '18:07', isMain: true },
  { id: 'isya', name: 'Isya', time: '19:16', isMain: true },
];

export const DKM_INFO = {
  establishedYear: '1998',
  capacity: '1.800 Jamaah',
  address: 'Jl. Melati No. 10, Jakarta Timur 13440',
  phone: '0812 3456 7890',
  email: 'info@masjid-alikhlas.or.id',
  chairperson: 'H. Abdullah Syafi’i, M.M.',
  facilities: [
    'Ruang Ibadah Utama Ber-AC Sentral (2 Lantai)',
    'Gedung TPA & Perpustakaan Islam Modern',
    'Area Wudhu Terpisah & Ramah Lansia/Disabilitas',
    'Aula Serbaguna Kajian & Akad Nikah',
    'Layanan Ambulans Umat & Klinik Sosial',
    'Halaman Parkir Luas & Aman 24 Jam',
  ],
};
