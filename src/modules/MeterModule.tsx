import React from 'react';
import { Gauge, AlertTriangle } from 'lucide-react';
import { METER_INDICATORS } from '../data/huskyData';

export interface MeterModuleProps {
  selectedIndicatorId: string;
  setSelectedIndicatorId: (id: string) => void;
  activeIndicator: (typeof METER_INDICATORS)[number];
}

export function MeterModule({
  selectedIndicatorId,
  setSelectedIndicatorId,
  activeIndicator,
}: MeterModuleProps) {
  return (
  <div id="tab-meter" className="tab-content space-y-5">
    {/* 1. KAD CIRI-CIRI UTAMA COCKPIT & PAPARAN TFT */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 gap-2">
        <h2 className="text-base font-bold text-indigo-700 flex items-center gap-2">
          <Gauge className="w-5 h-5" />
          <span>Kenali Panel Meter TFT 5-Inci & Kokpit SYM Husky 150</span>
        </h2>
        <span className="text-xs bg-indigo-100/90 text-indigo-800 border border-indigo-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          TFT Digital Display + Auto-Dimming
        </span>
      </div>

      <p className="text-xs text-[#3D375E] leading-relaxed">
        SYM Husky 150 dilengkapi paparan <strong>TFT berwarna penuh 5-inci</strong>{' '}
        dengan fungsi <em>Auto-Dimming</em> (pelarasan kecerahan automatik siang/malam).
        Paparan ini menyatukan maklumat kelajuan, takometer RPM, tolok bahan api, suhu
        enjin, bacaan voltan bateri masa nyata, jam digital, dan status sistem
        keselamatan.
      </p>

      {/* Grid Ciri Kokpit & Motosikal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-indigo-700 mb-1">Smart Keyless System</div>
          <p className="text-[#57507A]">
            Sistem kunci pintar tanpa anak kunci fizikal dengan penggera keselamatan dan
            pembuka penutup tangki minyak.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-emerald-700 mb-1">TCS & Dual-Channel ABS</div>
          <p className="text-[#57507A]">
            Brek cakera depan & belakang dengan ABS Bosch 10.0 serta Kawalan Traksi
            (TCS) boleh laras di meter.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-amber-700 mb-1">Tangki Minyak Gergasi 15L</div>
          <p className="text-[#57507A]">
            Kapasiti tangki 15 liter memberikan jarak tunggangan jauh melebihi 400–500
            KM setiap isian penuh.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-sky-700 mb-1">Port Pengecas USB</div>
          <p className="text-[#57507A]">
            Port USB Quick Charge 3.0 terbina di bahagian kokpit hadapan untuk mengecas
            telefon pintar/GPS.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-fuchsia-700 mb-1">Fork USD & Monoshock</div>
          <p className="text-[#57507A]">
            Suspensi hadapan <em>Upside-Down</em> (USD) dan penyerap hentak tunggal
            sisi untuk kestabilan lasak.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <div className="font-bold text-rose-700 mb-1">
            2 Butang Fizikal Kawalan &quot;M&quot; & &quot;S&quot;
          </div>
          <p className="text-[#57507A]">
            Semua tetapan meter dikawal sepenuhnya melalui kombinasi tekan pendek atau
            tekan lama butang <strong>M (Mode)</strong> dan <strong>S (Set)</strong>.
          </p>
        </div>
      </div>
    </div>

    {/* 2. PANDUAN PANTAS OPERASI BUTANG "M" & "S" */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Kad 1: Unit Kelajuan & Mod Jarak (Mileage) */}
      <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
        <h3 className="text-sm font-bold text-indigo-700 border-b border-violet-200/85 pb-2">
          1. Unit Kelajuan & Kitaran Jarak (Mileage)
        </h3>

        <div className="space-y-3 text-xs text-[#3D375E]">
          <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[#1E1B3A]">Tukar KM/H ↔ MP/H</span>
              <span className="font-mono text-[11px] bg-indigo-100/90 text-indigo-800 px-2 py-0.5 rounded border border-indigo-300/90">
                Tekan Lama &quot;S&quot; + &quot;M&quot; Serentak
              </span>
            </div>
            <p className="text-[#57507A]">
              Tekan dan tahan kedua-dua butang <strong>S dan M serentak</strong> untuk
              menukar paparan unit kelajuan antara kilometer sejam (KM/H) dan batu sejam
              (MP/H).
            </p>
          </div>

          <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1E1B3A]">Tukar Paparan Mileage</span>
              <span className="font-mono text-[11px] bg-violet-100/90 text-[#262247] px-2 py-0.5 rounded">
                Tekan Pendek &quot;M&quot;
              </span>
            </div>
            <p className="text-[#57507A]">
              Tekan pendek butang <strong>M</strong> untuk menukar paparan antara 3 mod:
            </p>
            <ul className="space-y-1.5 pl-2 border-l-2 border-indigo-400/80">
              <li>
                <strong>Total Mileage (ODO):</strong> Jumlah keseluruhan jarak perjalanan
                motosikal (tidak boleh di-reset).
              </li>
              <li>
                <strong>Single Mileage (Trip Meter Jarak Pendek):</strong> Untuk mengira
                jarak satu perjalanan/setiap isian minyak.
                <br />
                <span className="text-sky-700 font-semibold">
                  → Cara Reset ke 0:
                </span>{' '}
                Pada skrin Single Mileage,{' '}
                <strong>tekan lama butang &quot;S&quot;</strong>.
              </li>
              <li>
                <strong>Oil Mileage (Meter Servis Minyak Hitam):</strong> Mengira jarak
                sejak penukaran minyak enjin terakhir.
                <br />
                <span className="text-emerald-700 font-semibold">
                  → Cara Reset lampu servis 5,000 KM:
                </span>{' '}
                Pada skrin Oil Mileage,{' '}
                <strong>tekan pendek butang &quot;S&quot; sebanyak 2 kali</strong>{' '}
                berturut-turut.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Kad 2: Kawalan TCS & Tetapan Jam */}
      <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
        <h3 className="text-sm font-bold text-indigo-700 border-b border-violet-200/85 pb-2">
          2. Kawalan Sistem TCS & Tetapan Jam
        </h3>

        <div className="space-y-3 text-xs text-[#3D375E]">
          {/* TCS */}
          <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-emerald-700">
                Tetapan Kawalan Traksi (TCS)
              </span>
              <span className="font-mono text-[11px] bg-emerald-100/90 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300/90">
                Kelajuan &lt; 5 KM/H
              </span>
            </div>
            <p className="text-[#57507A] leading-relaxed">
              TCS secara lalai sentiasa <strong>AKTIF (ON)</strong> setiap kali suis
              dihidupkan. Untuk mematikan atau menghidupkan TCS:
              <br />• Pastikan motosikal berhenti atau bergerak di bawah{' '}
              <strong>5 KM/H</strong>.
              <br />•{' '}
              <strong>
                Tekan lama butang &quot;S&quot; selama lebih 2 saat
              </strong>{' '}
              sehingga status lampu penunjuk TCS berubah.
            </p>
          </div>

          {/* Jam */}
          <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85 space-y-1.5">
            <div className="font-bold text-amber-700 mb-1">
              Cara Menetapkan Jam (Clock Setting)
            </div>
            <ol className="list-decimal list-inside space-y-1 text-[#3D375E] leading-relaxed">
              <li>
                Pastikan paparan bawah berada pada skrin{' '}
                <strong>Voltan Bateri (Voltage)</strong>.
              </li>
              <li>
                Tekan pendek butang <strong>&quot;S&quot;</strong> untuk menukar paparan
                ke skrin <strong>Jam (Clock)</strong>.
              </li>
              <li>
                Tekan lama butang <strong>&quot;M&quot;</strong> sehingga digit{' '}
                <strong>Jam (Hour)</strong> mula berkelip. (Tekan pendek{' '}
                <strong>&quot;M&quot;</strong> untuk melaras nombor).
              </li>
              <li>
                Tekan pendek butang <strong>&quot;S&quot; sebanyak 2 kali</strong> untuk
                beralih ke digit <strong>Puluh Minit</strong> (laras dengan butang
                &quot;M&quot;).
              </li>
              <li>
                Tekan pendek butang <strong>&quot;S&quot; sebanyak 2 kali</strong> lagi
                untuk beralih ke digit <strong>Sa Minit</strong> (laras dengan butang
                &quot;M&quot;).
              </li>
              <li>
                Tekan pendek butang <strong>&quot;S&quot; sebanyak 2 kali</strong> untuk
                keluar dan menyimpan tetapan jam.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>

    {/* 3. SIMULASI LAMPU PENUNJUK PANEL METER */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
      <h3 className="text-xs font-bold text-[#262247]">
        Kenali Lampu Penunjuk Panel Meter (Klik Simbol Untuk Maksud & Tindakan):
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {METER_INDICATORS.map((ind) => {
          const isSelected = ind.id === selectedIndicatorId;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedIndicatorId(ind.id)}
              className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                isSelected
                  ? 'border-violet-400 bg-violet-100/90 text-[#1E1B3A]'
                  : 'border-violet-200/85 bg-[#F6F2FF] text-[#3D375E] hover:border-violet-300/80'
              }`}
            >
              <div className="font-mono font-bold text-xs text-indigo-700">
                [{ind.symbolLabel}]
              </div>
              <div className="text-[11px] mt-1 line-clamp-1">{ind.name}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 text-xs space-y-1.5">
        <div className="font-bold text-indigo-700">
          [{activeIndicator.symbolLabel}] {activeIndicator.name}
        </div>
        <p className="text-[#3D375E]">
          <strong>Maksud:</strong> {activeIndicator.meaning}
        </p>
        <p className="text-sky-800">
          <strong>Tindakan:</strong> {activeIndicator.action}
        </p>
      </div>
    </div>
  </div>
  );
}
