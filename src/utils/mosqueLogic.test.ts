import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFinancialSummary,
  formatCountdown,
  formatRupiah,
  generateFinanceCsv,
  getNextPrayer,
  searchMosqueContent,
  validateInfaqInput,
} from './mosqueLogic';
import {
  GALLERY_ITEMS,
  INITIAL_PROGRAMS,
  INITIAL_TRANSACTIONS,
  JAKARTA_PRAYER_TIMES,
} from '../data/mosqueData';

test('formatRupiah formats Indonesian currency with dot separators', () => {
  assert.equal(formatRupiah(125500000), 'Rp 125.500.000');
  assert.equal(formatRupiah(98750000), 'Rp 98.750.000');
  assert.equal(formatRupiah(26750000), 'Rp 26.750.000');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('initial financial transactions exactly match reference totals', () => {
  const summary = calculateFinancialSummary(INITIAL_TRANSACTIONS);
  assert.equal(summary.pemasukan, 125500000);
  assert.equal(summary.pengeluaran, 98750000);
  assert.equal(summary.saldoAkhir, 26750000);
});

test('adding a new infaq increases pemasukan and saldoAkhir accurately', () => {
  const updated = [
    {
      id: 'tx-new',
      date: '08 Mar 2025',
      title: 'Infaq Online - Budi Santoso',
      category: 'Infaq Operasional',
      type: 'pemasukan' as const,
      amount: 500000,
    },
    ...INITIAL_TRANSACTIONS,
  ];
  const summary = calculateFinancialSummary(updated);
  assert.equal(summary.pemasukan, 126000000);
  assert.equal(summary.pengeluaran, 98750000);
  assert.equal(summary.saldoAkhir, 27250000);
});

test('validateInfaqInput rejects empty donor or nominal below minimum', () => {
  const invalid = validateInfaqInput({
    donorName: '   ',
    amount: 5000,
    category: '',
    paymentMethod: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.donorName);
  assert.ok(invalid.errors.amount);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.paymentMethod);

  const valid = validateInfaqInput({
    donorName: 'Hamba Allah',
    amount: 100000,
    category: 'Infaq Operasional',
    paymentMethod: 'QRIS Masjid',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('getNextPrayer resolves upcoming prayer and wraps after Isya', () => {
  // 10:00 AM -> Dzuhur at 12:03 (123 minutes away)
  const midMorning = getNextPrayer(JAKARTA_PRAYER_TIMES, 10 * 60);
  assert.equal(midMorning.next.name, 'Dzuhur');
  assert.equal(midMorning.minutesRemaining, 123);
  assert.equal(midMorning.isTomorrow, false);
  assert.equal(formatCountdown(midMorning.minutesRemaining), '2 jam 3 menit lagi');

  // 22:00 PM -> Subuh tomorrow at 04:41 (401 minutes away)
  const lateNight = getNextPrayer(JAKARTA_PRAYER_TIMES, 22 * 60);
  assert.equal(lateNight.next.name, 'Subuh');
  assert.equal(lateNight.isTomorrow, true);
  assert.equal(lateNight.minutesRemaining, 401);
});

test('searchMosqueContent finds matching programs, gallery items, and transactions', () => {
  const results = searchMosqueContent(
    'TPA',
    INITIAL_PROGRAMS,
    GALLERY_ITEMS,
    INITIAL_TRANSACTIONS
  );
  assert.ok(results.some((r) => r.type === 'program' && r.refId === 'tpa-pendidikan'));
  assert.ok(results.some((r) => r.type === 'galeri' && r.refId === 'gal-tpa-santri'));
  assert.ok(results.some((r) => r.type === 'laporan'));
});

test('generateFinanceCsv outputs valid CSV header and transaction rows', () => {
  const csv = generateFinanceCsv(INITIAL_TRANSACTIONS.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^Tanggal,Keterangan,Kategori,Jenis,Nominal/);
  assert.match(lines[1], /24500000$/);
});
