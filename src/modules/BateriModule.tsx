import React from 'react';
import {
  BatteryCharging,
  Zap,
  SlidersHorizontal,
  AlertTriangle,
  Wrench,
  CalendarCheck,
} from 'lucide-react';
import { FUSE_SPECS } from '../data/huskyData';

export interface BateriModuleProps {
  selectedFuseId: string;
  setSelectedFuseId: (id: string) => void;
  activeFuse: (typeof FUSE_SPECS)[number];
  restingVoltage: number;
  setRestingVoltage: (val: number) => void;
  chargingVoltage: number;
  setChargingVoltage: (val: number) => void;
}

export function BateriModule({
  selectedFuseId,
  setSelectedFuseId,
  activeFuse,
  restingVoltage,
  setRestingVoltage,
  chargingVoltage,
  setChargingVoltage,
}: BateriModuleProps) {
  return (
  <div id="tab-bateri" className="tab-content space-y-5">
    {/* 1. KAD INFO BATERI & FIUS */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 gap-2">
        <h2 className="text-base font-bold text-emerald-700 flex items-center gap-2">
          <BatteryCharging className="w-5 h-5" />
          <span>Spesifikasi Bateri & Sistem Fius</span>
        </h2>
        <span className="text-xs bg-emerald-100/90 text-emerald-800 border border-emerald-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          Model Bateri: YTZ10S (Gel / Maintenance-Free)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <span className="text-[#57507A] block mb-1">Julat Harga Pasaran:</span>
          <p className="text-[#1E1B3A] font-bold text-sm tabular-nums">RM80 – RM120</p>
          <span className="text-[11px] text-[#6B648F]">
            Paling bajet sekitar RM65 (Gel).
          </span>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <span className="text-[#57507A] block mb-1">Spesifikasi Fius Motosikal:</span>
          <p className="text-[#1E1B3A] font-bold text-sm font-mono">
            25A + (20A × 2) + (15A × 3)
          </p>
          <span className="text-[11px] text-rose-700 font-medium">
            Dilarang bypass guna wayar tembaga.
          </span>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85">
          <span className="text-[#57507A] block mb-1">Voltan Pengecasan Sihat:</span>
          <p className="text-emerald-700 font-bold text-sm font-mono tabular-nums">
            13.8V – 14.8V
          </p>
          <span className="text-[11px] text-[#6B648F]">
            Semasa enjin hidup / menunggang.
          </span>
        </div>
      </div>

      <p className="text-xs text-[#57507A] leading-relaxed">
        *Bateri YTZ10S SYM Husky terdedah kepada tarikan arus bersedia (
        <em>standby drain</em>) daripada sistem{' '}
        <strong>Smart Keyless, jam panel meter TFT, dan memori ECU</strong> walaupun
        suis utama dimatikan. Elakkan juga semburan air bertekanan tinggi terus ke kotak
        fius semasa mencuci motosikal.
      </p>

      {/* Diagram Interaktif Kotak Fius */}
      <div className="border-t border-violet-200/85 pt-4">
        <h3 className="text-xs font-bold text-[#262247] mb-2.5">
          Senarai Litar Kotak Fius (Klik Fius Untuk Lihat Fungsi & Simptom):
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-3">
          {FUSE_SPECS.map((fuse) => {
            const isSelected = fuse.id === selectedFuseId;
            return (
              <button
                key={fuse.id}
                type="button"
                onClick={() => setSelectedFuseId(fuse.id)}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-100/80 text-[#1E1B3A]'
                    : 'border-violet-200/85 bg-[#F6F2FF] text-[#3D375E] hover:border-violet-300/80'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#57507A]">{fuse.id}</span>
                  <span className="font-bold text-emerald-700">{fuse.ampere}</span>
                </div>
                <p className="text-[11px] font-semibold mt-1 line-clamp-1">
                  {fuse.title}
                </p>
              </button>
            );
          })}
        </div>

        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 text-xs space-y-1.5">
          <div className="font-semibold text-emerald-700">
            [{activeFuse.id} · {activeFuse.ampere}] {activeFuse.title} (Warna:{' '}
            {activeFuse.colorCode})
          </div>
          <p className="text-[#3D375E]">
            <strong>Fungsi Litar:</strong> {activeFuse.circuitDescription}
          </p>
          <p className="text-rose-800">
            <strong>Simptom Jika Terbakar:</strong> {activeFuse.symptomIfBlown}
          </p>
        </div>
      </div>
    </div>

    {/* 2. JADUAL PANDUAN VOLTAN BATERI */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <h3 className="text-sm font-bold text-[#262247] flex items-center gap-2">
        <Zap className="w-4 h-4 text-emerald-700" />
        <span>Pecahan Status Voltan Bateri (Sebelum & Semasa Menghidupkan Enjin)</span>
      </h3>
      <div className="overflow-x-auto border border-violet-200/85 rounded-xl">
        <table className="w-full text-xs text-left border-collapse min-w-[600px]">
          <thead className="bg-[#F6F2FF] text-[#57507A] border-b border-violet-200/85 uppercase">
            <tr>
              <th className="p-2.5 border-r border-violet-200/85 w-36">Bacaan Voltan</th>
              <th className="p-2.5 border-r border-violet-200/85 w-24 text-center">
                Anggaran Cas
              </th>
              <th className="p-2.5 border-r border-violet-200/85 w-36">Status Bateri</th>
              <th className="p-2.5">Keterangan & Tindakan Disyorkan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-200/70 text-[#3D375E]">
            <tr className="hover:bg-[#F6F2FF]">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-emerald-700">
                12.6V – 12.8V
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                100%
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-emerald-100/90 text-emerald-800 border border-emerald-300/90 font-semibold">
                  Sangat Sihat
                </span>
              </td>
              <td className="p-2.5">
                Bacaan ideal semasa suis ON (enjin belum hidup). Sedia untuk ditunggang.
              </td>
            </tr>
            <tr className="hover:bg-[#F6F2FF]">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-sky-700">
                12.2V – 12.4V
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                50% – 75%
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-sky-100/90 text-sky-800 border border-sky-300/90 font-semibold">
                  Normal / Sederhana
                </span>
              </td>
              <td className="p-2.5">
                Masih boleh hidupkan enjin. Tunggang selama 20–30 minit untuk cas
                semula.
              </td>
            </tr>
            <tr className="hover:bg-[#F6F2FF]">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-amber-700">
                11.9V – 12.1V
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                25%
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-amber-100/90 text-amber-800 border border-amber-300/90 font-semibold">
                  Lemah
                </span>
              </td>
              <td className="p-2.5">
                Starter mula terasa berat. Perlu dicas menggunakan{' '}
                <em>Smart Charger</em> segera.
              </td>
            </tr>
            <tr className="hover:bg-[#F6F2FF]">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-rose-700">
                &lt; 11.5V
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                0% (Kong)
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-rose-100/90 text-rose-800 border border-rose-300/90 font-semibold">
                  Kritikal / Kong
                </span>
              </td>
              <td className="p-2.5">
                Enjin gagal dihidupkan (bunyi klik relay). Perlu Jumper atau cas luaran.
              </td>
            </tr>
            <tr className="hover:bg-[#F6F2FF] bg-[#F9F7FF]">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-amber-800">
                &lt; 9.6V (Cranking)
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                Drop Teruk
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-rose-100/90 text-rose-800 border border-rose-300/90 font-semibold">
                  Sel Bateri Rosak
                </span>
              </td>
              <td className="p-2.5">
                Jika voltan jatuh bawah 9.6V semasa tekan starter, sel dalaman sudah
                lemah dan bateri perlu ditukar baru.
              </td>
            </tr>
            <tr className="hover:bg-[#F6F2FF] bg-emerald-50/90">
              <td className="p-2.5 border-r border-violet-200/85 font-mono font-bold text-emerald-700">
                13.8V – 14.8V
              </td>
              <td className="p-2.5 border-r border-violet-200/85 text-center font-semibold">
                Mengecas
              </td>
              <td className="p-2.5 border-r border-violet-200/85">
                <span className="px-2 py-0.5 rounded bg-emerald-100/90 text-emerald-800 border border-emerald-300/90 font-semibold">
                  Sistem Cas Baik
                </span>
              </td>
              <td className="p-2.5">
                Bacaan normal semasa enjin hidup. Jika &lt; 13.5V atau &gt; 15.0V,
                periksa <strong>Rectifier / Stator Coil</strong>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Penguji Bacaan Voltan Interaktif */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 text-xs">
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#3D375E]">Simulasi Voltan Enjin Mati:</span>
            <span className="font-mono font-bold text-sky-700 tabular-nums">
              {restingVoltage.toFixed(1)} V
            </span>
          </div>
          <input
            type="range"
            min="10.5"
            max="13.0"
            step="0.1"
            value={restingVoltage}
            onChange={(e) => setRestingVoltage(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <p className="text-[11px]">
            {restingVoltage >= 12.6 ? (
              <span className="text-emerald-700 font-semibold">
                Sangat Sihat (100% — Sedia Ditunggang)
              </span>
            ) : restingVoltage >= 12.2 ? (
              <span className="text-sky-700 font-semibold">
                Normal / Sederhana (50%–75% — Tunggang 20–30 minit)
              </span>
            ) : restingVoltage >= 11.9 ? (
              <span className="text-amber-700 font-semibold">
                Lemah (25% — Perlu Cas Smart Charger Segera)
              </span>
            ) : (
              <span className="text-rose-700 font-semibold">
                Kritikal / Kong (&lt; 11.5V — Perlu Jumper / Cas Luaran)
              </span>
            )}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#3D375E]">Simulasi Voltan Semasa Enjin Hidup:</span>
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              {chargingVoltage.toFixed(1)} V
            </span>
          </div>
          <input
            type="range"
            min="12.0"
            max="15.5"
            step="0.1"
            value={chargingVoltage}
            onChange={(e) => setChargingVoltage(parseFloat(e.target.value))}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <p className="text-[11px]">
            {chargingVoltage >= 13.8 && chargingVoltage <= 14.8 ? (
              <span className="text-emerald-700 font-semibold">
                Sistem Cas Baik (13.8V–14.8V)
              </span>
            ) : chargingVoltage > 14.8 ? (
              <span className="text-rose-700 font-semibold">
                Terlebih Cas (&gt; 14.8V) — Periksa Rectifier!
              </span>
            ) : (
              <span className="text-amber-700 font-semibold">
                Kurang Cas (&lt; 13.8V) — Periksa Stator Coil / Rectifier!
              </span>
            )}
          </p>
        </div>
      </div>
    </div>

    {/* 3. TIPS PENJAGAAN MOTOSIKAL TIDAK DIGUNAKAN */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50">
      <h3 className="text-sm font-bold text-[#262247] mb-3 flex items-center gap-2">
        <CalendarCheck className="w-4 h-4 text-sky-700" />
        <span>Panduan Penjagaan Bateri Mengikut Tempoh Tidak Digunakan</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        {/* 3 Hari */}
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-sky-700 text-sm">3 Hari Terbiar</span>
            <span className="text-[10px] bg-sky-100/90 text-sky-800 px-2 py-0.5 rounded border border-sky-300/90">
              Ringan
            </span>
          </div>
          <ul className="space-y-1.5 text-[#3D375E] list-disc list-inside leading-relaxed">
            <li>Pastikan tombol Smart Key diputar sepenuhnya ke posisi OFF.</li>
            <li>
              Jauhkan kunci Fob sekurang-kurangnya <strong>3 hingga 5 meter</strong>{' '}
              dari motosikal supaya isyarat radio tidak aktif berterusan.
            </li>
            <li>Cabut sebarang pengecas USB daripada port USB meter.</li>
          </ul>
        </div>

        {/* 1 Minggu */}
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-700 text-sm">7 Hari (1 Minggu)</span>
            <span className="text-[10px] bg-amber-100/90 text-amber-800 px-2 py-0.5 rounded border border-amber-300/90">
              Sederhana
            </span>
          </div>
          <ul className="space-y-1.5 text-[#3D375E] list-disc list-inside leading-relaxed">
            <li>
              Elakkan sekadar hidupkan enjin melahu (<em>idling</em>) selama 2–3 minit
              kerana ia tidak cukup menggantikan arus permulaan (<em>cranking</em>).
            </li>
            <li>
              Sebaiknya tunggang motosikal selama <strong>15–20 minit</strong> atau
              gunakan <em>Smart Trickle Charger</em>.
            </li>
          </ul>
        </div>

        {/* 1 Bulan */}
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-rose-700 text-sm">30 Hari (1 Bulan)</span>
            <span className="text-[10px] bg-rose-100/90 text-rose-800 px-2 py-0.5 rounded border border-rose-300/90">
              Kritikal
            </span>
          </div>
          <ul className="space-y-1.5 text-[#3D375E] list-disc list-inside leading-relaxed">
            <li>
              <strong>Cabut terminal Negatif (-)</strong> bateri untuk memutuskan
              tarikan arus bersedia sepenuhnya.
            </li>
            <li>
              Atau sambungkan bateri pada <em>Automatic Smart Maintainer Charger</em>{' '}
              sepanjang tempoh disimpan.
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* 4. KAEDAH PEMULIHAN: 3 CARA JUMPER & CARA CAS DIY */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <h3 className="text-sm font-bold text-[#262247] flex items-center gap-2">
        <Wrench className="w-4 h-4 text-rose-700" />
        <span>Kaedah Kecemasan: 3 Cara Jumper & Servis Cas DIY Bateri YTZ10S</span>
      </h3>

      {/* 3 Kaedah Jumper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-1.5">
          <h4 className="font-bold text-emerald-700">
            1. Portable Jump Starter (Paling Disyorkan)
          </h4>
          <p className="text-[#3D375E] leading-relaxed">
            Kepit klip <strong>Merah pada Positif (+)</strong> dan{' '}
            <strong>Hitam pada Negatif (-)</strong>. Hidupkan powerbank jumper, tekan
            starter motosikal, dan tanggalkan klip sebaik sahaja enjin hidup (dalam
            masa 30 saat).
          </p>
        </div>

        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-1.5">
          <h4 className="font-bold text-sky-700">2. Dari Motosikal Lain</h4>
          <p className="text-[#3D375E] leading-relaxed">
            Pastikan kedua-dua motosikal menggunakan sistem 12V.{' '}
            <strong>Wajib matikan enjin motor penderma</strong> sebelum menyambung kabel
            Merah (+) ke (+) dan Hitam (-) ke (-) bagi mengelakkan lonjakan voltan (
            <em>voltage spike</em>) pada ECU.
          </p>
        </div>

        <div className="bg-[#F6F2FF] border border-rose-300/90 rounded-xl p-3.5 space-y-1.5">
          <h4 className="font-bold text-rose-700">3. Dari Bateri Kereta (Hati-Hati)</h4>
          <p className="text-[#3D375E] leading-relaxed">
            <strong className="text-rose-700">AMARAN: ENJIN KERETA MESTI MATI.</strong>{' '}
            Alternator kereta yang hidup menghasilkan arus (Ampere) tinggi yang boleh
            membakar ECU dan Rectifier SYM Husky. Sambung (+) ke (+), (-) ke (-),
            hidupkan motor dan terus cabut kabel.
          </p>
        </div>
      </div>

      {/* Cara Cas Bateri Sendiri */}
      <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-4 text-xs space-y-2">
        <h4 className="font-bold text-amber-700 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          <span>Langkah Mengecas Bateri Sendiri di Rumah (DIY Smart Charger)</span>
        </h4>
        <ol className="list-decimal list-inside space-y-1.5 text-[#3D375E] leading-relaxed">
          <li>
            Gunakan pengecas khas motosikal jenis{' '}
            <strong>12V Smart Charger / Trickle Charger</strong> dengan kadar arus
            rendah (<strong>0.8A hingga 1.5A</strong> sahaja).
          </li>
          <li>
            <strong>Jangan guna mod kereta (5A–10A)</strong> kerana bateri Gel YTZ10S
            akan menjadi panas, kembung, dan rosak kekal.
          </li>
          <li>
            Jika membuka bateri dari motosikal: Tanggalkan terminal{' '}
            <strong>Negatif (-) dahulu</strong>, diikuti Positif (+).
          </li>
          <li>
            Semasa memasang semula: Pasangkan terminal{' '}
            <strong>Positif (+) dahulu</strong>, diikuti Negatif (-).
          </li>
          <li>
            Cas sehingga penunjuk pengecas bertukar hijau (<em>Full / Float Mode</em>)
            yang lazimnya mengambil masa 4 hingga 6 jam.
          </li>
        </ol>
      </div>
    </div>
  </div>
  );
}
