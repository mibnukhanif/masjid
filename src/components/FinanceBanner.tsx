import React from 'react';
import { ArrowRight, Calculator, Coins, HandCoins } from 'lucide-react';
import { formatRupiah } from '../utils/mosqueLogic';
import { IslamicStarIcon } from './Ornaments';

interface FinanceBannerProps {
  pemasukan: number;
  pengeluaran: number;
  saldoAkhir: number;
  onOpenFullReport: () => void;
}

export function FinanceBanner({
  pemasukan,
  pengeluaran,
  saldoAkhir,
  onOpenFullReport,
}: FinanceBannerProps) {
  return (
    <section id="laporan" className="bg-white pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        <div className="mosque-geo-pattern-dark rounded-[22px] p-6 sm:p-8 lg:px-9 lg:py-7 shadow-[0_14px_32px_rgba(15,68,50,0.2)] border border-[#D4AD5B]/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-1.5">
                <IslamicStarIcon
                  className="w-4 h-4"
                  fill="#E3C170"
                  inner="#0F4432"
                />
                <span className="text-[13.5px] font-semibold text-[#E8CB80]">
                  Laporan Keuangan
                </span>
              </div>

              <h2 className="font-display text-[26px] sm:text-[30px] font-bold leading-tight text-white mb-2.5">
                Transparansi Pengelolaan Dana
              </h2>

              <p className="text-[13.5px] sm:text-[14px] leading-[1.6] text-[#D7E8DF] mb-5">
                Kami berkomitmen untuk mengelola dana masjid secara amanah dan
                transparan demi kemaslahatan umat.
              </p>

              <button
                type="button"
                onClick={onOpenFullReport}
                className="gold-btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C170]"
              >
                <span>Lihat Laporan Lengkap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right White 3-Column Financial Metrics Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white px-4 py-5 sm:px-6 sm:py-6 shadow-md">
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E6ECE8]">
                  {/* Pemasukan */}
                  <div className="flex flex-col items-center text-center py-3 sm:py-1 sm:px-3">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF4E4] text-[#C49635]">
                      <Coins className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                    <span className="text-[13px] font-medium text-[#54685F] mb-0.5">
                      Pemasukan
                    </span>
                    <span
                      data-testid="metric-pemasukan"
                      className="text-[18px] sm:text-[19px] font-bold text-[#113A2B] tabular-nums"
                    >
                      {formatRupiah(pemasukan)}
                    </span>
                  </div>

                  {/* Pengeluaran */}
                  <div className="flex flex-col items-center text-center py-3 sm:py-1 sm:px-3">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6F0] text-[#1D7448]">
                      <HandCoins className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                    <span className="text-[13px] font-medium text-[#54685F] mb-0.5">
                      Pengeluaran
                    </span>
                    <span
                      data-testid="metric-pengeluaran"
                      className="text-[18px] sm:text-[19px] font-bold text-[#113A2B] tabular-nums"
                    >
                      {formatRupiah(pengeluaran)}
                    </span>
                  </div>

                  {/* Saldo Akhir */}
                  <div className="flex flex-col items-center text-center py-3 sm:py-1 sm:px-3">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3EC] text-[#114835]">
                      <Calculator className="w-6 h-6" strokeWidth={1.9} />
                    </div>
                    <span className="text-[13px] font-medium text-[#54685F] mb-0.5">
                      Saldo Akhir
                    </span>
                    <span
                      data-testid="metric-saldo"
                      className="text-[18px] sm:text-[19px] font-bold text-[#113A2B] tabular-nums"
                    >
                      {formatRupiah(saldoAkhir)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
