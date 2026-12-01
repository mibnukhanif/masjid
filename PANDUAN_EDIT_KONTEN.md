# Panduan Lengkap Mengedit Seluruh Konten Website Masjid Al-Ikhlas

Panduan ini disusun agar siapa pun (pengurus DKM, admin masjid, maupun pengembang) dapat mengubah **seluruh konten** di dalam website ini **tanpa terkecuali** — mulai dari teks, foto, warna, font, logo, jadwal sholat, nomor rekening infaq, laporan keuangan, peta lokasi, tautan media sosial, hingga seluruh isi jendela popup (modal).

---

## Daftar Isi

1. [Peta Cepat: Ingin Edit Apa? Buka File Mana?](#1-peta-cepat-ingin-edit-apa-buka-file-mana)
2. [Persiapan & Aturan Dasar Sebelum Mengedit](#2-persiapan--aturan-dasar-sebelum-mengedit)
3. [Judul Tab Browser, SEO & Identitas Aplikasi](#3-judul-tab-browser-seo--identitas-aplikasi)
4. [Warna Tema, Font, Pola Geometris & Tombol](#4-warna-tema-font-pola-geometris--tombol)
5. [Mengganti Semua Foto & Gambar Website](#5-mengganti-semua-foto--gambar-website)
6. [Header / Menu Navigasi Atas](#6-header--menu-navigasi-atas)
7. [Bagian Hero (Banner Utama Atas)](#7-bagian-hero-banner-utama-atas)
8. [Bagian Tentang Masjid, 3 Pilar & Kartu Visi Misi](#8-bagian-tentang-masjid-3-pilar--kartu-visi-misi)
9. [Bagian Kegiatan Masjid (Program Unggulan)](#9-bagian-kegiatan-masjid-program-unggulan)
10. [Bagian Galeri Kegiatan (Foto & Video)](#10-bagian-galeri-kegiatan-foto--video)
11. [Bagian Laporan Keuangan (Transparansi Dana)](#11-bagian-laporan-keuangan-transparansi-dana)
12. [Bagian Footer, Kontak, Tautan Cepat, Peta & Media Sosial](#12-bagian-footer-kontak-tautan-cepat-peta--media-sosial)
13. [Logo Masjid, Peta Vektor & Ornamen Islami (SVG)](#13-logo-masjid-peta-vektor--ornamen-islami-svg)
14. [Seluruh Konten di Dalam 8 Popup (Modal Interaktif)](#14-seluruh-konten-di-dalam-8-popup-modal-interaktif)
    - [14.1 Modal Infaq Online & Nomor Rekening](#141-modal-infaq-online--nomor-rekening)
    - [14.2 Modal Jadwal Sholat & Khutbah Jumat](#142-modal-jadwal-sholat--khutbah-jumat)
    - [14.3 Modal Profil, Sejarah, Fasilitas & Pengurus DKM](#143-modal-profil-sejarah-fasilitas--pengurus-dkm)
    - [14.4 Modal Semua Kegiatan & Form Pendaftaran](#144-modal-semua-kegiatan--form-pendaftaran)
    - [14.5 Modal Galeri & Lightbox](#145-modal-galeri--lightbox)
    - [14.6 Modal Laporan Keuangan Lengkap & Ekspor CSV](#146-modal-laporan-keuangan-lengkap--ekspor-csv)
    - [14.7 Modal Lokasi & Formulir Kirim Pesan](#147-modal-lokasi--formulir-kirim-pesan)
    - [14.8 Modal Pencarian & Kata Kunci Populer](#148-modal-pencarian--kata-kunci-populer)
15. [Aturan Validasi, Format Rupiah & Unit Test](#15-aturan-validasi-format-rupiah--unit-test)
16. [Susunan Seksi Halaman & Reset Data Tersimpan (`localStorage`)](#16-susunan-seksi-halaman--reset-data-tersimpan-localstorage)
17. [Checklist Cepat Ganti Nama Masjid Secara Menyeluruh](#17-checklist-cepat-ganti-nama-masjid-secara-menyeluruh)
18. [Cara Memeriksa & Membangun Website Setelah Mengedit](#18-cara-memeriksa--membangun-website-setelah-mengedit)

---

## 1. Peta Cepat: Ingin Edit Apa? Buka File Mana?

| Bagian / Konten yang Ingin Diedit | Lokasi File |
|---|---|
| Nama & deskripsi aplikasi (metadata) | `/metadata.json` |
| Judul tab browser, deskripsi SEO, Google Fonts | `/index.html` |
| Palet warna hijau/emas, font, pola geometris, warna tombol | `/src/index.css` |
| Daftar gambar/foto, daftar program, galeri, transaksi keuangan, jadwal sholat, info DKM & fasilitas | `/src/data/mosqueData.ts` |
| Menu navigasi atas, teks logo header, tombol "Infaq Sekarang" | `/src/components/Navbar.tsx` |
| Judul utama Hero, deskripsi Hero, tombol "Infaq Online" & "Jadwal Sholat" | `/src/components/HeroSection.tsx` |
| Profil singkat, kutipan kartu melayang, 3 pilar, Visi & 4 poin Misi | `/src/components/AboutSection.tsx` |
| Judul seksi Program Unggulan, pemetaan ikon kartu, tombol "Lihat Semua Kegiatan" | `/src/components/ProgramsSection.tsx` |
| Judul seksi Galeri, tombol "Lihat Galeri", jumlah foto di beranda | `/src/components/GallerySection.tsx` |
| Banner Laporan Keuangan & label Pemasukan/Pengeluaran/Saldo Akhir | `/src/components/FinanceBanner.tsx` |
| Footer (slogan, kontak, tautan cepat, hak cipta, tombol sosial media) | `/src/components/FooterSection.tsx` |
| Logo masjid SVG, bintang Islami, lengkungan Hero, daun dekoratif, ornamen bawah footer, peta vektor Jakarta Timur | `/src/components/Ornaments.tsx` |
| Semua isi 8 modal popup (rekening infaq, khutbah Jumat, pengurus DKM, form pendaftaran, pencarian, kontak, dll.) | `/src/components/InteractiveModals.tsx` |
| Minimal nominal infaq (`Rp 10.000`), pesan error validasi, format Rupiah, header CSV | `/src/utils/mosqueLogic.ts` |
| Pengujian otomatis logika (unit test) | `/src/utils/mosqueLogic.test.ts` |
| Urutan seksi halaman & kunci penyimpanan `localStorage` | `/src/App.tsx` |

---

## 2. Persiapan & Aturan Dasar Sebelum Mengedit

Agar proses pengeditan berjalan aman dan tidak menimbulkan error:

1. **Perhatikan tanda kutip (`'...'` atau `"..."`)**:
   - Setiap teks di dalam file `.ts` / `.tsx` diapit tanda kutip.
   - Jika teks bahasa Indonesia mengandung tanda apostrof seperti `Al-Qur'an` atau `Ba'da`, gunakan tanda kutip lengkung `’` (`Al-Qur’an`, `Ba’da`) atau apit kalimat dengan tanda kutip ganda `"..."` agar tidak memutus kode.
2. **Jangan menghapus koma (`,`)**:
   - Di dalam daftar objek (`INITIAL_PROGRAMS`, `GALLERY_ITEMS`, `INITIAL_TRANSACTIONS`, `JAKARTA_PRAYER_TIMES`), setiap baris properti dipisahkan oleh tanda koma `,`.
3. **Penulisan angka nominal Rupiah di kode**:
   - Di kode TypeScript (`amount`), tulis angka polos **tanpa titik** dan **tanpa "Rp"**, contoh: `24500000` (bukan `Rp 24.500.000`). Website akan otomatis memformatnya menjadi `Rp 24.500.000`.
4. **Penulisan jam sholat**:
   - Wajib format 24 jam `HH:MM`, contoh: `'04:41'`, `'18:07'`.

---

## 3. Judul Tab Browser, SEO & Identitas Aplikasi

### A. `/metadata.json`
Mengatur nama dan deskripsi proyek di AI Studio / metadata aplikasi:
```json
{
  "name": "Masjid Al-Ikhlas",
  "description": "Website resmi Masjid Al-Ikhlas — pusat ibadah, dakwah, pendidikan Islam, jadwal sholat, dokumentasi kegiatan, transparansi laporan keuangan, dan layanan infaq online."
}
```
- Ubah nilai `"name"` dan `"description"` sesuai nama masjid Anda.

### B. `/index.html`
Mengatur teks yang muncul di tab browser, hasil pencarian Google, dan pratinjau link saat dibagikan ke WhatsApp/Media Sosial:
- `<html lang="id">` — Bahasa dokumen.
- `<title>Masjid Al-Ikhlas — Bersama Membangun Masjid, Meraih Ridha-Nya</title>` — Judul tab browser.
- `<meta name="description" content="..." />` — Ringkasan untuk mesin pencari.
- `<meta property="og:title" content="..." />` dan `<meta property="og:description" content="..." />` — Judul & ringkasan saat link dibagikan.
- `<link href="https://fonts.googleapis.com/css2?family=Playfair+Display...&family=Plus+Jakarta+Sans..." rel="stylesheet" />` — Memuat jenis huruf utama website.

---

## 4. Warna Tema, Font, Pola Geometris & Tombol

Buka file **`/src/index.css`**.

### A. Mengubah Font & Palet Warna Dasar (`@theme`)
```css
@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-serif: "Playfair Display", Georgia, Cambria, "Times New Roman", serif;
  --color-mosque-950: #092c20;
  --color-mosque-900: #0d3a2a;
  --color-mosque-800: #114835;
  --color-mosque-700: #175c44;
  --color-mosque-100: #e9f2eb;
  --color-mosque-50: #f3f8f4;
  --color-gold-600: #9f792c;
  --color-gold-500: #bf9540;
  --color-gold-400: #d4ad5b;
  --color-gold-200: #ead9b0;
  --color-cream-50: #fbf9f2;
}
```
- `--font-serif` dipakai untuk semua judul besar (`h1`, `h2`, dan kelas `.font-display`).
- `--font-sans` dipakai untuk seluruh paragraf, menu, tabel, dan tombol.

### B. Mengubah Pola Geometris Latar Belakang
- `.mosque-geo-pattern-light` — Latar belakang hijau mint lembut dengan motif bintang Islami tipis pada seksi **Kegiatan Masjid**. Ubah `background-color: #ebf3ec;` atau warna garis `stroke='%23114835'`.
- `.mosque-geo-pattern-dark` — Latar belakang hijau zamrud tua dengan motif garis emas pada banner **Laporan Keuangan** dan banner **Jadwal Sholat Berikutnya**. Ubah `background-color: #0f4432;` atau `stroke='%23d4ad5b'`.

### C. Mengubah Warna Gradien Tombol Utama
- `.gold-btn-gradient` — Tombol emas (**Infaq Sekarang**, **Lihat Laporan Lengkap**, **Konfirmasi Infaq**).
- `.mosque-btn-gradient` — Tombol hijau tua (**Infaq Online**, **Selengkapnya**, **Lihat Semua Kegiatan**, dll.).

> **Catatan Warna Komponen**: Beberapa komponen menggunakan kode warna hex langsung dari Tailwind seperti `bg-[#114835]` (hijau utama), `bg-[#0E3E2E]` (footer), `bg-[#FAF7EE]` (krem kartu Visi & Misi), dan `text-[#9F792C]` (emas label kecil). Untuk mengubah warna secara serentak di seluruh proyek, gunakan fitur *Find and Replace* di editor Anda terhadap kode hex tersebut.

---

## 5. Mengganti Semua Foto & Gambar Website

Semua jalur foto terpusat di objek **`MOSQUE_IMAGES`** dalam file **`/src/data/mosqueData.ts`**:

```ts
export const MOSQUE_IMAGES = {
  hero: '/src/assets/images/hero_masjid_al_ikhlas_1796095917912.jpg',
  interior: '/src/assets/images/interior_masjid_hall_1796095919600.jpg',
  kajian: '/src/assets/images/program_kajian_rutin_1796095920235.jpg',
  tpa: '/src/assets/images/program_tpa_anak_1796095920850.jpg',
  santunan: '/src/assets/images/program_santunan_sosial_1796095922338.jpg',
  jamaahDakwah: '/src/assets/images/program_jamaah_dakwah_1796095924369.jpg',
} as const;
```

### Cara Mengganti Foto dengan Foto Masjid Asli Anda:
1. Siapkan file foto baru berformat `.jpg`, `.jpeg`, atau `.webp` (disarankan resolusi lebar minimal `1200px` agar tajam).
2. Letakkan file foto Anda ke dalam folder **`/src/assets/images/`** (misalnya: `/src/assets/images/masjid-baru.jpg`).
   *(Atau bisa juga diletakkan di `/public/images/masjid-baru.jpg` lalu dipanggil sebagai `'/images/masjid-baru.jpg'`.)*
3. Ganti path pada kunci yang sesuai di `MOSQUE_IMAGES` dalam `/src/data/mosqueData.ts`.

### Pemetaan Foto yang Dipakai di Website:
| Kunci di `MOSQUE_IMAGES` | Dipakai di Bagian Mana Saja? | Rasio Ideal |
|---|---|---|
| `hero` | Latar belakang Hero & Galeri #1 (Arsitektur Utama) | `16:9` (bangunan masjid di sisi kanan) |
| `interior` | Foto berbingkai Tentang Masjid, Program #3 (Sholat Berjamaah), Galeri #2, & Modal Profil | `4:3` |
| `kajian` | Program #1 (Kajian Rutin Islam) & Galeri #5 | `4:3` |
| `tpa` | Program #2 (TPA & Pendidikan Anak) & Galeri #3 | `4:3` |
| `santunan` | Program #4 (Santunan & Sosial) & Galeri #6 | `4:3` |
| `jamaahDakwah` | Program #5 (Seminar & Dakwah) & Galeri #4 | `16:9` |

> **Tips Memisahkan Foto**: Jika Anda ingin Program #3 (`Sholat Berjamaah`) atau foto Galeri memiliki foto sendiri yang berbeda dari `interior` atau `hero`, cukup tambahkan kunci baru di `MOSQUE_IMAGES` (misalnya `sholat: '/src/assets/images/sholat.jpg'`) lalu pasang pada item terkait di `INITIAL_PROGRAMS` atau `GALLERY_ITEMS`.

---

## 6. Header / Menu Navigasi Atas

Buka file **`/src/components/Navbar.tsx`**.

1. **Daftar Menu Navigasi (`NAV_ITEMS`)**:
   ```ts
   const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
     { id: 'beranda', label: 'Beranda' },
     { id: 'tentang', label: 'Tentang' },
     { id: 'kegiatan', label: 'Kegiatan' },
     { id: 'galeri', label: 'Galeri' },
     { id: 'laporan', label: 'Laporan' },
     { id: 'lokasi', label: 'Lokasi' },
     { id: 'kontak', label: 'Kontak' },
   ];
   ```
   - Anda dapat mengubah teks `label` (misalnya `'Kegiatan'` menjadi `'Program'`).
   - Pastikan `id` tetap cocok dengan atribut `id="..."` pada masing-masing seksi halaman agar fitur klik & gulir otomatis (*smooth scroll*) tetap berfungsi.
2. **Teks Logo Header**:
   - Baris atas kecil: `Masjid`
   - Baris utama besar: `Al-Ikhlas`
3. **Tombol Pencarian**:
   - Ikon kaca pembesar dengan `aria-label="Cari kegiatan, galeri, atau laporan"`.
4. **Tombol Emas Kanan Atas**:
   - Teks tombol: `Infaq Sekarang`.

---

## 7. Bagian Hero (Banner Utama Atas)

Buka file **`/src/components/HeroSection.tsx`**.

Semua elemen yang dapat diedit:
1. **Posisi & Crop Gambar Hero**:
   - Atribut `className` pada `<img>` hero (`object-[74%_44%] sm:object-[68%_42%] lg:object-[72%_40%]`) mengatur titik fokus foto masjid di layar HP, tablet, dan desktop.
   - `alt="Eksterior Masjid Al-Ikhlas Jakarta Timur dengan kubah hijau dan menara megah"` — Teks alternatif gambar.
2. **Gradasi Putih Sisi Kiri**:
   - Blok `linear-gradient(90deg, ...)` membuat sisi kiri foto memudar mulus ke putih agar judul terbaca jelas. Jika foto baru Anda lebih gelap/terang, Anda bisa menaikkan/menurunkan persentase stop gradien tersebut.
3. **Label Kecil (Kicker Badge)**:
   - Teks: `Masjid Al-Ikhlas` (di samping ikon kubah mini).
4. **Judul Utama (`<h1>`)**:
   ```tsx
   Bersama Membangun
   <br className="hidden sm:inline" /> Masjid, Meraih Ridha-Nya
   ```
   - Tag `<br className="hidden sm:inline" />` memaksa jeda baris kedua di desktop agar tampil persis 2 baris.
5. **Paragraf Deskripsi (`<p>`)**:
   - Teks: `Masjid Al-Ikhlas hadir sebagai pusat ibadah, dakwah dan kegiatan umat untuk membangun masyarakat yang lebih baik dan bertakwa.`
6. **Dua Tombol Aksi**:
   - Tombol hijau utama: `Infaq Online` (membuka Modal Infaq).
   - Tombol putih bergaris tepi: `Jadwal Sholat` (membuka Modal Jadwal Sholat).

---

## 8. Bagian Tentang Masjid, 3 Pilar & Kartu Visi Misi

Buka file **`/src/components/AboutSection.tsx`**.

### A. Kolom Kiri (Foto Interior & Kartu Kutipan)
- Foto diambil otomatis dari `MOSQUE_IMAGES.interior` (dengan `alt="Interior ruang ibadah utama Masjid Al-Ikhlas dengan karpet hijau dan mihrab berukir"`).
- **Teks Kartu Kutipan Melayang**:
  ```tsx
  Dengan Ilmu, Kita Dekat kepada Allah
  ```
  Ubah teks di dalam tag `<p>` tersebut sesuai semboyan/kutipan masjid Anda.

### B. Kolom Tengah (Profil Singkat & 3 Pilar)
- **Label Kecil (Kicker)**: `Tentang Masjid`
- **Judul (`<h2>`)**: `Masjid Al-Ikhlas`
- **Paragraf Deskripsi**: `Masjid Al-Ikhlas adalah rumah ibadah yang dibangun dengan semangat kebersamaan, untuk menjadi pusat ibadah, dakwah, pendidikan, dan kegiatan sosial bagi seluruh umat.`
- **3 Pilar Ikon** (masing-masing punya ikon dari `lucide-react` dan label teks):
  1. `Tempat Ibadah Nyaman` (ikon `HandHelping`)
  2. `Pusat Dakwah dan Pendidikan` (ikon `BookOpen`)
  3. `Kegiatan Sosial untuk Umat` (ikon `Users`)
- **Tombol Hijau**: `Selengkapnya` (membuka Modal Profil & Sejarah).

### C. Kolom Kanan (Kartu Visi & Misi Berbingkai Emas)
- **Judul Kartu (`<h3>`)**: `Visi & Misi`
- **Judul & Isi Visi**:
  - Heading: `Visi`
  - Isi: `Menjadi masjid yang makmur, bermanfaat dan diridhai Allah SWT.`
- **Judul & Daftar Misi (`MISSIONS`)** di bagian atas file:
  ```ts
  const MISSIONS = [
    'Meningkatkan kualitas ibadah',
    'Mengembangkan dakwah Islam',
    'Membina ukhuwah umat',
    'Berperan dalam kegiatan sosial',
  ];
  ```
  Anda bebas mengubah, menambah, atau mengurangi item di dalam array `MISSIONS`.

---

## 9. Bagian Kegiatan Masjid (Program Unggulan)

Konten seksi ini dibagi menjadi 2 file:

### A. Judul & Tombol Seksi — `/src/components/ProgramsSection.tsx`
- **Label Kecil**: `Kegiatan Masjid`
- **Judul Utama**: `Program Unggulan Kami`
- **Subjudul**: `Berbagai kegiatan untuk meningkatkan keimanan dan kebersamaan umat`
- **Tombol Bawah**: `Lihat Semua Kegiatan`
- **Pemetaan Ikon (`ProgramIcon`)**: Mengaitkan nilai `iconKey` (`'book'`, `'users'`, `'prayer'`, `'heart'`, `'mic'`) ke ikon `lucide-react`.

### B. Isi Kartu Program — `/src/data/mosqueData.ts` (`INITIAL_PROGRAMS`)
Setiap program memiliki struktur berikut:
```ts
{
  id: 'kajian-rutin',                          // ID unik (tanpa spasi)
  title: 'Kajian Rutin Islam',                 // Judul lengkap (tampil di modal & pencarian)
  shortTitle: 'Kajian Rutin\nIslam',           // Judul di kartu beranda (\n = pindah baris)
  category: 'Dakwah',                          // Pilihan: 'Ibadah' | 'Pendidikan' | 'Sosial' | 'Dakwah'
  schedule: 'Setiap Selasa & Jumat, Ba’da Maghrib',
  location: 'Ruang Ibadah Utama Lt. 1',
  coordinator: 'Ust. H. Ahmad Fauzi, Lc., M.A.',
  description: 'Kajian tematik tafsir Al-Qur’an...',
  image: MOSQUE_IMAGES.kajian,                 // Path foto
  imagePosition: 'object-center',              // Fokus crop foto (mis. 'object-[50%_78%]')
  iconKey: 'book',                             // Pilihan: 'book' | 'users' | 'prayer' | 'heart' | 'mic'
  participantsCount: 145,                      // Jumlah jamaah terdaftar awal
}
```
- **Menambah program baru**: Salin salah satu blok objek `{ ... }` lalu tempel di dalam array `INITIAL_PROGRAMS` dengan `id` yang unik.
- **Catatan Layout**: Grid desktop di `ProgramsSection.tsx` memakai `lg:grid-cols-5` yang ideal untuk 5 kartu sejajar. Jika jumlah program menjadi 4 atau 6, ubah `lg:grid-cols-5` menjadi `lg:grid-cols-4` atau `lg:grid-cols-3`.

---

## 10. Bagian Galeri Kegiatan (Foto & Video)

### A. Teks Pengantar Seksi — `/src/components/GallerySection.tsx`
- **Label Kecil**: `Galeri Kegiatan`
- **Judul (`<h2>`)**: `Dokumentasi Program & Kegiatan Kami`
- **Paragraf**: `Berbagai momen berharga kegiatan di Masjid Al-Ikhlas dalam bentuk foto dan video.`
- **Tombol**: `Lihat Galeri`
- **Jumlah Foto di Halaman Utama**: Baris `const featured = items.slice(0, 4);` menampilkan **4 item pertama** dari `GALLERY_ITEMS`. Seluruh item lainnya tetap muncul ketika tombol `Lihat Galeri` diklik.

### B. Daftar Foto & Video — `/src/data/mosqueData.ts` (`GALLERY_ITEMS`)
```ts
{
  id: 'gal-tausiyah-mimbar',
  title: 'Tausiyah & Tabligh Akbar Ahad Pagi',
  category: 'Video',                           // Pilihan: 'Foto' | 'Video'
  date: '2 Maret 2025',
  duration: '18:45',                           // Opsional, khusus category 'Video'
  caption: 'Dokumentasi tausiyah penguatan ukhuwah Islamiyah...',
  image: MOSQUE_IMAGES.jamaahDakwah,
  imageClassName: 'object-[92%_35%] scale-[1.12]', // Posisi & zoom thumbnail
}
```
- Jika `category` bernilai `'Video'`, tombol ikon Play otomatis muncul di pojok kanan atas foto dan di dalam modal lightbox.

---

## 11. Bagian Laporan Keuangan (Transparansi Dana)

### A. Teks Banner Hijau — `/src/components/FinanceBanner.tsx`
- **Label Kecil**: `Laporan Keuangan`
- **Judul (`<h2>`)**: `Transparansi Pengelolaan Dana`
- **Deskripsi**: `Kami berkomitmen untuk mengelola dana masjid secara amanah dan transparan demi kemaslahatan umat.`
- **Tombol Emas**: `Lihat Laporan Lengkap`
- **Label 3 Kolom Metrik**: `Pemasukan`, `Pengeluaran`, `Saldo Akhir`.

### B. Data Nominal & Rincian Transaksi — `/src/data/mosqueData.ts` (`INITIAL_TRANSACTIONS`)
**Angka `Pemasukan`, `Pengeluaran`, dan `Saldo Akhir` TIDAK ditulis manual di banner**, melainkan **dihitung otomatis** dari seluruh transaksi di `INITIAL_TRANSACTIONS`!

Struktur setiap transaksi:
```ts
{
  id: 'tx-1',
  date: '07 Mar 2025',
  title: 'Infaq Kotak Jumat Pekan I',
  category: 'Infaq Operasional',
  type: 'pemasukan',              // 'pemasukan' atau 'pengeluaran'
  amount: 24500000,               // Nominal Rupiah tanpa titik
  donorOrNote: 'Jamaah Sholat Jumat',
}
```
- Rumus otomatis di `/src/utils/mosqueLogic.ts`:
  - `Pemasukan` = jumlah semua transaksi bertipe `'pemasukan'` (default awal: `Rp 125.500.000`).
  - `Pengeluaran` = jumlah semua transaksi bertipe `'pengeluaran'` (default awal: `Rp 98.750.000`).
  - `Saldo Akhir` = `Pemasukan - Pengeluaran` (default awal: `Rp 26.750.000`).

> **PENTING**: Karena transaksi disimpan sementara di `localStorage` browser pengguna, jika Anda mengubah `INITIAL_TRANSACTIONS` dan angkanya belum berubah di browser Anda, lihat [Bagian 16](#16-susunan-seksi-halaman--reset-data-tersimpan-localstorage) untuk memperbarui versi kunci storage atau membersihkan cache browser.

---

## 12. Bagian Footer, Kontak, Tautan Cepat, Peta & Media Sosial

Buka file **`/src/components/FooterSection.tsx`** dan **`/src/data/mosqueData.ts`** (`DKM_INFO`).

### A. Data Kontak Terpusat (`/src/data/mosqueData.ts` -> `DKM_INFO`)
```ts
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
```
Mengubah `phone` dan `email` di `DKM_INFO` otomatis memperbarui **Footer** sekaligus **Modal Lokasi & Kontak**.

### B. Teks Langsung di `/src/components/FooterSection.tsx`
1. **Kolom 1 (Brand)**:
   - Teks: `Masjid` dan `Al-Ikhlas`
   - Slogan italic: `Bersama dalam Iman,` / `Menuju Ridha Allah`
2. **Kolom 2 (`Kontak Kami`)**:
   - Nomor telepon & email diambil dari `DKM_INFO.phone` & `DKM_INFO.email`.
   - Alamat ringkas di baris ke-3 ditulis langsung: `Jl. Melati No. 10, Jakarta Timur` (ubah baris ini juga jika mengganti alamat!).
3. **Kolom 3 (`Tautan Cepat`)**:
   - Judul: `Tautan Cepat`
   - 6 tombol tautan: `Tentang Kami`, `Laporan`, `Kegiatan`, `Lokasi`, `Galeri`, `Kontak`.
4. **Kolom 4 (`Lokasi Masjid`)**:
   - Judul: `Lokasi Masjid`
   - Kartu peta menggunakan komponen `<JakartaMapCard />` (lihat Bagian 13).
5. **Baris Hak Cipta Bawah**:
   - Teks: `© 2025 Masjid Al-Ikhlas. Semua Hak Dilindungi.`
6. **4 Tombol Media Sosial (Facebook, YouTube, Instagram, WhatsApp)**:
   - Saat ini keempat tombol membuka Modal Kontak agar tidak mengarah ke link kosong.
   - Untuk mengarahkan ke akun media sosial asli masjid Anda, ganti `<button type="button" onClick={...}>` menjadi tag `<a>`:
     ```tsx
     <a
       href="https://instagram.com/masjidalikhlas"
       target="_blank"
       rel="noopener noreferrer"
       aria-label="Instagram Masjid Al-Ikhlas"
       className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E3E2E] hover:bg-[#E8CB80] transition-colors"
     >
       {/* ikon SVG */}
     </a>
     ```

---

## 13. Logo Masjid, Peta Vektor & Ornamen Islami (SVG)

Buka file **`/src/components/Ornaments.tsx`**. File ini menyimpan semua elemen grafis vektor:

1. **`MosqueLogoMark`**:
   - Ikon kubah & dua menara masjid di Header dan Footer.
   - Warna dikontrol oleh variabel `primaryFill`, `accentStroke`, dan `archCut`.
   - Jika ingin mengganti logo SVG dengan file logo `.png`/`.svg` milik masjid sendiri, cukup ganti isi `return (...)` menjadi `<img src="/src/assets/images/logo-masjid.png" alt="Logo Masjid" className={className} />`.
2. **`MiniMosqueBadgeIcon`**:
   - Ikon masjid kecil pada label `Masjid Al-Ikhlas` di bagian Hero.
3. **`IslamicStarIcon`**:
   - Bintang Islami segi delapan di samping label `Tentang Masjid`, `Kegiatan Masjid`, `Galeri Kegiatan`, `Laporan Keuangan`, serta puncak kartu `Visi & Misi`.
4. **`HeroBottomCurve`**:
   - Lengkungan hijau tua & pita emas di bagian bawah Hero. Warna gradasi diatur di `<linearGradient id="heroGoldBand">` dan `<linearGradient id="heroGreenBand">`.
5. **`BotanicalLeafAccent`**:
   - Ornamen daun hijau di sudut kiri foto Tentang Masjid serta sudut bawah seksi Kegiatan Masjid.
6. **`FooterGeometricBorder`**:
   - Pita pola geometris Islami hijau-emas di bagian paling bawah Footer.
7. **`JakartaMapCard`**:
   - Peta ilustratif jalan sekitar masjid yang muncul di Footer & Modal Lokasi.
   - **Teks di dalam SVG yang perlu Anda ubah jika pindah lokasi**:
     - `Jl. Raya Kalimalang`
     - `Jakarta Timur`
     - `Taman Melati`
     - Label pin merah: `Masjid Al-Ikhlas`
     - `aria-label="Buka peta lokasi dan petunjuk arah Masjid Al-Ikhlas Jakarta Timur"`
     - Teks tombol hover: `Lihat Peta`
   - Anda juga bisa mengganti SVG peta ini dengan screenshot peta lokasi masjid Anda (`<img>`) atau embed peta sesuai kebutuhan.

---

## 14. Seluruh Konten di Dalam 8 Popup (Modal Interaktif)

Semua jendela popup berada di satu file terpadu: **`/src/components/InteractiveModals.tsx`**.

### 14.1 Modal Infaq Online & Nomor Rekening
Cari bagian **`1. INFAQ ONLINE MODAL`** (`InfaqModal`):
- **Pilihan Nominal Cepat (`PRESET_AMOUNTS`)**:
  ```ts
  const PRESET_AMOUNTS = [50000, 100000, 250000, 500000, 1000000];
  ```
- **Kategori Peruntukan (`INFAQ_CATEGORIES`)**:
  ```ts
  const INFAQ_CATEGORIES = [
    'Infaq Operasional',
    'Pembangunan Masjid',
    'Santunan & Sosial',
    'Pendidikan TPA',
  ];
  ```
- **Daftar Metode Pembayaran & Nomor Rekening (`PAYMENT_METHODS`)**:
  ```ts
  const PAYMENT_METHODS = [
    'QRIS Masjid Al-Ikhlas',
    'Transfer BSI · 7120-8899-10',
    'Transfer Mandiri · 125-00-0987654-3',
  ];
  ```
  > Ganti nomor rekening BSI/Mandiri dan nama QRIS di sini dengan rekening resmi DKM masjid Anda.
- **Teks Judul & Subjudul Modal**:
  - `title="Infaq Online Masjid Al-Ikhlas"`
  - `subtitle="Salurkan infaq terbaik Anda secara amanah dan tercatat langsung dalam laporan transparansi dana."`
- **Teks Struk Konfirmasi**:
  - `Jazakumullahu Khairan Katsiran`
  - `Infaq Anda telah tercatat dalam Laporan Keuangan Masjid Al-Ikhlas.`
  - Tombol: `Selesai & Lihat Pembaruan Saldo`
- **Label & Placeholder Formulir**:
  - `Pilih Nominal Infaq`, `Atau Masukkan Nominal Lain (Rp)`, `Nama Donatur`, `Peruntukan Dana`, `Metode Pembayaran`, `Doa atau Catatan (Opsional)`, `Total Infaq`, tombol `Konfirmasi Infaq`.

### 14.2 Modal Jadwal Sholat & Khutbah Jumat
- **Data Jam Sholat**: Edit di `/src/data/mosqueData.ts` pada **`JAKARTA_PRAYER_TIMES`**:
  ```ts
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
  ```
  *(Nilai `isMain: true` menandakan 5 waktu sholat fardhu yang dipakai untuk hitung mundur "Waktu Sholat Berikutnya".)*
- **Teks Judul, Zona Waktu & Khutbah Jumat** di `/src/components/InteractiveModals.tsx` (`PrayerScheduleModal`):
  - `title="Jadwal Sholat — Jakarta Timur"`
  - `subtitle={`${dateLabel} · Masjid Al-Ikhlas, Jl. Melati No. 10`}`
  - Zona waktu `WIB` (ubah ke `WITA` atau `WIT` jika masjid berada di luar wilayah WIB).
  - **Blok Jadwal Khutbah Jumat Pekan Ini**:
    ```tsx
    Khatib & Imam: <strong>Dr. KH. Zainuddin Malik</strong> · Tema:{' '}
    <em>“Memakmurkan Masjid sebagai Cahaya Peradaban Umat”</em> · Mulai
    12.03 WIB.
    ```

### 14.3 Modal Profil, Sejarah, Fasilitas & Pengurus DKM
Cari bagian **`3. TENTANG MASJID DETAIL MODAL`** (`AboutDetailModal`):
- Judul: `Profil & Sejarah Masjid Al-Ikhlas`
- Tahun berdiri, kapasitas, daftar fasilitas, dan Ketua Umum DKM diambil otomatis dari `DKM_INFO` di `/src/data/mosqueData.ts`.
- **Paragraf Sejarah Masjid**: Teks `Masjid Al-Ikhlas didirikan atas gotong royong warga Jakarta Timur...` berada langsung di `AboutDetailModal`.
- **Susunan Pengurus DKM**:
  - Periode: `Pengurus DKM Periode 2024–2027`
  - Ketua Umum DKM: `DKM_INFO.chairperson`
  - Imam Rawatib & Bidang Ibadah: `H. Muhammad Ridwan`
  - Bendahara & Transparansi Dana: `Ir. H. Suryanto Pratama`
- Tombol bawah: `Dukung Kemakmuran Masjid`.

### 14.4 Modal Semua Kegiatan & Form Pendaftaran
Cari bagian **`4. KEGIATAN & PROGRAM DETAIL MODAL`** (`ProgramsModal`):
- Filter kategori: `const categories = ['Semua', 'Ibadah', 'Dakwah', 'Pendidikan', 'Sosial'];`
- Judul daftar semua kegiatan: `Semua Program & Kegiatan Masjid`
- Subjudul: `Pilih program untuk melihat jadwal lengkap dan pendaftaran jamaah`
- Form pendaftaran di detail program:
  - Judul form: `Daftar Mengikuti Kegiatan Ini`
  - Placeholder input: `Nama Lengkap`, `No. WhatsApp (mis. 0812...)`
  - Pesan validasi: `Mohon isi nama lengkap dan nomor WhatsApp aktif.`
  - Pesan sukses: ``Pendaftaran ${participantName.trim()} untuk ${selectedProgram.title} berhasil dicatat.``
  - Tombol: `Daftar Sekarang`, `← Lihat semua kegiatan`.

### 14.5 Modal Galeri & Lightbox
Cari bagian **`5. GALERI & LIGHTBOX MODAL`** (`GalleryModal`):
- Judul: `Galeri Dokumentasi Masjid Al-Ikhlas`
- Subjudul: `Arsip foto dan video kegiatan ibadah, pendidikan TPA, serta bakti sosial umat`
- Tab filter: `Semua`, `Foto`, `Video`
- Tombol navigasi Lightbox: `← Kembali ke Semua Galeri`, `Sebelumnya`, `Berikutnya`.

### 14.6 Modal Laporan Keuangan Lengkap & Ekspor CSV
Cari bagian **`6. LAPORAN KEUANGAN LENGKAP MODAL`** (`FinanceReportModal`):
- Judul: `Laporan Keuangan Masjid Al-Ikhlas`
- Subjudul: `Rekapitulasi pemasukan, pengeluaran, dan saldo kas periode berjalan secara transparan`
- 3 kartu ringkasan: `Total Pemasukan`, `Total Pengeluaran`, `Saldo Kas Akhir`
- Tab filter: `Semua Mutasi`, `Pemasukan`, `Pengeluaran`
- Nama file CSV yang diunduh saat klik **Unduh CSV**:
  ```ts
  link.download = 'laporan-keuangan-masjid-al-ikhlas.csv';
  ```
- Header kolom tabel: `Tanggal`, `Keterangan`, `Kategori`, `Nominal`.

### 14.7 Modal Lokasi & Formulir Kirim Pesan
Cari bagian **`7. LOKASI & KONTAK MODAL`** (`LocationContactModal`):
- Judul tab lokasi: `Lokasi Masjid Al-Ikhlas`
- Judul tab kontak: `Hubungi Pengurus DKM`
- Jam operasional (subjudul): `Jl. Melati No. 10, Jakarta Timur · Buka setiap hari 04.00 – 22.00 WIB`
- Detail alamat, telepon, dan email diambil otomatis dari `DKM_INFO`.
- Tombol: `Salin Alamat Masjid` / `Alamat Tersalin`, `Hubungi Sekretariat`.
- Form Kirim Pesan:
  - Label: `Nama Lengkap`, `Alamat Email`, `Pesan / Pertanyaan`, tombol `Kirim Pesan`.
  - Pesan validasi: `Mohon lengkapi nama, email valid, dan isi pesan Anda.`
  - Pesan konfirmasi terkirim: `Pesan Anda Telah Diterima` & `Terima kasih, ... Pengurus Sekretariat Masjid Al-Ikhlas akan menghubungi Anda melalui ...`.

### 14.8 Modal Pencarian & Kata Kunci Populer
Cari bagian **`8. SEARCH MODAL`** (`SearchModal`):
- Judul: `Pencarian Masjid Al-Ikhlas`
- Subjudul: `Cari program kajian, TPA, dokumentasi galeri, atau laporan keuangan`
- Placeholder kolom cari: `Ketik kata kunci: Kajian, TPA, Santunan, Infaq...`
- **Daftar Kata Kunci Populer (tombol cepat)**:
  ```tsx
  {['Kajian', 'TPA', 'Santunan', 'Sholat', 'Wakaf'].map((term) => ...)}
  ```
- Pesan ketika hasil tidak ditemukan: `Tidak ditemukan hasil untuk “...”. Coba kata kunci lain seperti Kajian, TPA, atau Infaq.`

---

## 15. Aturan Validasi, Format Rupiah & Unit Test

### A. `/src/utils/mosqueLogic.ts`
File ini mengatur seluruh logika perhitungan dan validasi:
1. **`formatRupiah(amount)`**: Mengubah angka menjadi format `Rp 125.500.000`.
2. **`validateInfaqInput(draft)`**:
   - Nominal infaq minimal saat ini adalah **`10000`** (`Rp 10.000`). Ubah angka `10000` dan pesan `'Minimal nominal infaq adalah Rp 10.000.'` jika ingin menaikkan/menurunkan batas minimal.
   - Pesan error nama donatur, peruntukan, dan metode pembayaran juga ada di fungsi ini.
3. **`formatCountdown(minutesRemaining)`**: Mengatur teks hitung mundur waktu sholat (`... jam ... menit lagi`).
4. **`generateFinanceCsv(transactions)`**: Mengatur baris judul kolom pada file CSV unduhan (`['Tanggal', 'Keterangan', 'Kategori', 'Jenis', 'Nominal (IDR)']`).

### B. `/src/utils/mosqueLogic.test.ts`
File pengujian otomatis ini memverifikasi bahwa:
- Total `INITIAL_TRANSACTIONS` bernilai `125500000` (Pemasukan), `98750000` (Pengeluaran), dan `26750000` (Saldo Akhir).
- Jadwal Dzuhur (`12:03`) dan Subuh (`04:41`) terdeteksi dengan benar.
- Pencarian kata `'TPA'` menemukan program, galeri, dan transaksi terkait.

> **Penting**: Jika Anda mengubah angka transaksi awal di `INITIAL_TRANSACTIONS` atau mengubah jam sholat di `JAKARTA_PRAYER_TIMES`, perbarui juga angka ekspektasi di `/src/utils/mosqueLogic.test.ts` agar pengujian otomatis tetap hijau.

---

## 16. Susunan Seksi Halaman & Reset Data Tersimpan (`localStorage`)

Buka file **`/src/App.tsx`**.

1. **Mengubah Urutan Seksi di Halaman Utama**:
   Di dalam blok `<main className="flex-1">`, Anda dapat mengatur ulang urutan komponen:
   - `<HeroSection />`
   - `<AboutSection />`
   - `<ProgramsSection />`
   - `<GallerySection />`
   - `<FinanceBanner />`
2. **Menyegarkan Data Keuangan Awal di Browser Pengguna (`STORAGE_KEY_TX`)**:
   Website menyimpan transaksi infaq pengguna di browser menggunakan kunci:
   ```ts
   const STORAGE_KEY_TX = 'masjid_al_ikhlas_transactions_v1';
   ```
   - Setiap kali Anda mengubah daftar **`INITIAL_TRANSACTIONS`** di `/src/data/mosqueData.ts` untuk periode laporan baru (misalnya bulan April 2025), **ubah nama kunci ini** menjadi versi berikutnya, misalnya:
     ```ts
     const STORAGE_KEY_TX = 'masjid_al_ikhlas_transactions_v2';
     ```
   - Dengan menaikkan versi (`v1` -> `v2`), seluruh pengunjung otomatis melihat angka laporan keuangan terbaru Anda tanpa tertimpa cache lama di browser mereka.

---

## 17. Checklist Cepat Ganti Nama Masjid Secara Menyeluruh

Jika Anda ingin menggunakan template website ini untuk masjid lain (misalnya **"Masjid Al-Falah"**), periksa dan ganti teks **"Al-Ikhlas"** & alamat **"Jl. Melati No. 10, Jakarta Timur"** di semua file berikut:

- [ ] `/metadata.json` — Nama & deskripsi aplikasi
- [ ] `/index.html` — `<title>`, `description`, `og:title`, `og:description`
- [ ] `/src/data/mosqueData.ts` — `MOSQUE_IMAGES`, `INITIAL_PROGRAMS`, `GALLERY_ITEMS`, `INITIAL_TRANSACTIONS`, `JAKARTA_PRAYER_TIMES`, `DKM_INFO`
- [ ] `/src/components/Navbar.tsx` — Teks logo `Masjid Al-Ikhlas`
- [ ] `/src/components/HeroSection.tsx` — Badge, `alt` foto, dan teks deskripsi
- [ ] `/src/components/AboutSection.tsx` — Judul `Masjid Al-Ikhlas`, paragraf, Visi & Misi
- [ ] `/src/components/GallerySection.tsx` — Paragraf deskripsi galeri
- [ ] `/src/components/FooterSection.tsx` — Logo footer, alamat ringkas, hak cipta `© 2025 ...`, dan tautan sosial media
- [ ] `/src/components/Ornaments.tsx` — Label jalan & pin peta di `JakartaMapCard`
- [ ] `/src/components/InteractiveModals.tsx` — Nomor rekening infaq, judul/subjudul modal, jadwal khutbah Jumat, sejarah, daftar pengurus DKM, nama file CSV, dan jam operasional
- [ ] `/src/App.tsx` — Nama kunci `STORAGE_KEY_TX`

---

## 18. Cara Memeriksa & Membangun Website Setelah Mengedit

Setelah selesai melakukan perubahan, jalankan perintah berikut di terminal (dari folder utama proyek) untuk memastikan tidak ada kesalahan ketik kode:

```bash
# 1. Jalankan pengujian logika (unit test)
npx --yes tsx --test src/utils/mosqueLogic.test.ts

# 2. Periksa kesalahan tipe & sintaks TypeScript
npm run lint

# 3. Bangun versi produksi website
npm run build
```

Jika semua perintah di atas selesai tanpa pesan error, website masjid Anda siap digunakan dan dipublikasikan.
