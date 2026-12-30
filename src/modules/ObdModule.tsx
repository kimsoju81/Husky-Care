import React from 'react';
import {
  Cpu,
  Smartphone,
  Plug,
  ShieldCheck,
  MapPin,
  Bluetooth,
  Terminal,
  Play,
  Trash2,
  Search,
  AlertTriangle,
  Wrench,
  Lightbulb,
  Globe,
  ShoppingCart,
  Video,
} from 'lucide-react';
import { OBD_CODES_LIST, SYM_FLASH_CODES } from '../data/huskyData';

export interface ElmLogEntry {
  id: string;
  time: string;
  sender: string;
  message: string;
  color: string;
}

export interface ObdModuleProps {
  obdSearch: string;
  setObdSearch: (val: string) => void;
  obdCategory: string;
  setObdCategory: (val: string) => void;
  filteredObdList: typeof OBD_CODES_LIST;
  gpsPermission: 'prompt' | 'granted' | 'denied' | 'unsupported';
  gpsLocationInfo: string;
  requestGpsPermission: () => void;
  btPermission: 'prompt' | 'granted' | 'denied' | 'unsupported';
  btDeviceName: string;
  connectBluetoothELM: () => Promise<void>;
  activateAllObdPermissions: () => Promise<void>;
  elmLogs: ElmLogEntry[];
  elmStatusText: string;
  elmStatusColor: string;
  liveRPM: string;
  liveCoolant: string;
  liveBattery: string;
  liveMIL: string;
  liveMILColor: string;
  elmLogWindowRef: React.RefObject<HTMLDivElement | null>;
  runECUScanSimulator: () => void;
  clearECUCodes: () => void;
}

export function ObdModule({
  obdSearch,
  setObdSearch,
  obdCategory,
  setObdCategory,
  filteredObdList,
  gpsPermission,
  gpsLocationInfo,
  requestGpsPermission,
  btPermission,
  btDeviceName,
  connectBluetoothELM,
  activateAllObdPermissions,
  elmLogs,
  elmStatusText,
  elmStatusColor,
  liveRPM,
  liveCoolant,
  liveBattery,
  liveMIL,
  liveMILColor,
  elmLogWindowRef,
  runECUScanSimulator,
  clearECUCodes,
}: ObdModuleProps) {
  return (
  <div id="tab-obd" className="tab-content space-y-5">
    {/* 1. KAD PENGENALAN OBD-II & CAR SCANNER INFO */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 mb-4 gap-2">
        <h2 className="text-base font-bold text-amber-700 flex items-center gap-2">
          <Cpu className="w-5 h-5" />
          <span>Diagnosis OBD-II & Integrasi Car Scanner ELM327</span>
        </h2>
        <span className="text-xs bg-amber-100/90 text-amber-800 border border-amber-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          Piawaian Euro 4 / Euro 5 (Buletin IB: 419)
        </span>
      </div>

      <p className="text-xs text-[#3D375E] leading-relaxed mb-3">
        Sistem diagnostik pintar ini menggabungkan pangkalan data rasmi SYM Husky 150
        bersama protokol diagnostik standard ELM327 OBD-II seperti yang digunakan oleh
        perisian terkemuka{' '}
        <a
          href="https://www.carscanner.info/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-700 underline font-semibold"
        >
          Car Scanner ELM OBD2
        </a>
        .
      </p>

      {/* Integrasi Car Scanner Rasmi & Adapter Euro 5 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="bg-[#F6F2FF] p-3.5 rounded-xl border border-violet-200/85 space-y-1.5">
          <span className="font-bold text-sky-700 flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Aplikasi Car Scanner ELM OBD2 (Android):</span>
          </span>
          <p className="text-[#57507A] text-[11px] leading-relaxed">
            Membaca live sensor, freeze frames, pecutan enjin, dan memadam lampu amaran
            enjin (MIL/Check Engine) menggunakan profil protokol ISO 15765-4 CAN /
            K-Line.
          </p>
          <div className="pt-1 flex flex-wrap gap-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.ovz.carscanner"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1"
            >
              <Play className="w-3 h-3" />
              <span>Buka Car Scanner</span>
            </a>
            <a
              href="https://www.carscanner.info/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-100/90 hover:bg-violet-200/80 text-[#3D375E] border border-violet-300/80 px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1"
            >
              <Globe className="w-3 h-3" />
              <span>Info Rasmi</span>
            </a>
          </div>
        </div>

        <div className="bg-[#F6F2FF] p-3.5 rounded-xl border border-violet-200/85 space-y-1.5">
          <span className="font-bold text-amber-700 flex items-center gap-1.5">
            <Plug className="w-3.5 h-3.5" />
            <span>Perkakasan Diperlukan untuk SYM Husky 150:</span>
          </span>
          <p className="text-[#57507A] text-[11px] leading-relaxed">
            1. <strong>Pengimbas ELM327 Bluetooth v1.5 / v2.1</strong> (serasi Android).
            <br />
            2. <strong>Kabel Penyesuai 6-Pin ke 16-Pin Euro 5 (SYM)</strong> untuk soket
            bawah tempat duduk.
          </p>
          <div className="pt-1 flex flex-wrap gap-2">
            <a
              href="https://s.shopee.com.my/1gJFAHbqDY"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-600 hover:bg-amber-500 text-white px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1"
            >
              <ShoppingCart className="w-3 h-3" />
              <span>Beli Scanner OBD (RM30+)</span>
            </a>
            <a
              href="https://vt.tiktok.com/ZS9Dt2RCqXTH7-1tX60/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-violet-100/90 hover:bg-violet-200/80 text-[#3D375E] border border-violet-300/80 px-2.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1"
            >
              <Video className="w-3 h-3" />
              <span>Video Cara Sambung</span>
            </a>
          </div>
        </div>
      </div>

      {/* KEBENARAN APLIKASI (APP PERMISSIONS): GPS & BLUETOOTH UNTUK KEGUNAAN OBD ELM327 */}
      <div className="mt-4 bg-[#F5F0FF] border border-sky-300/90 rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-violet-200/85 pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
            <h3 className="text-xs font-bold text-[#1E1B3A]">
              Kebenaran Aplikasi (App Permissions): GPS & Bluetooth untuk OBD ELM327
            </h3>
          </div>
          <button
            type="button"
            onClick={activateAllObdPermissions}
            className="bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer w-fit"
          >
            Aktifkan GPS & Bluetooth Serentak
          </button>
        </div>

        <p className="text-[11px] text-[#57507A] leading-relaxed">
          Sistem Android & penyemak imbas moden memerlukan kebenaran{' '}
          <strong className="text-[#262247]">Lokasi (GPS)</strong> dan{' '}
          <strong className="text-[#262247]">Bluetooth</strong> untuk mengimbas peranti
          Bluetooth Low Energy (BLE) ELM327 serta menyelaraskan bacaan kelajuan/perbatuan
          semasa diagnosis ECU.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* Kad Kebenaran GPS */}
          <div className="bg-white border border-violet-200/85 rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#262247]">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                <span>Kebenaran Lokasi (GPS)</span>
              </div>
              <div className="text-[11px] text-[#57507A]">
                Status:{' '}
                <span
                  className={
                    gpsPermission === 'granted'
                      ? 'text-emerald-700 font-semibold'
                      : gpsPermission === 'denied'
                      ? 'text-rose-700 font-semibold'
                      : 'text-amber-700 font-semibold'
                  }
                >
                  {gpsPermission === 'granted'
                    ? 'Dibenarkan (Aktif ✓)'
                    : gpsPermission === 'denied'
                    ? 'Ditolak (Sila Benarkan)'
                    : gpsPermission === 'unsupported'
                    ? 'Tidak Disokong'
                    : 'Menunggu Kebenaran'}
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#6B648F]">
                Koordinat: {gpsLocationInfo}
              </div>
            </div>
            <button
              type="button"
              onClick={requestGpsPermission}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer shrink-0 ${
                gpsPermission === 'granted'
                  ? 'bg-emerald-100/90 text-emerald-800 border border-emerald-300 hover:bg-emerald-200/80'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {gpsPermission === 'granted' ? 'Kemas Kini GPS' : 'Benarkan GPS'}
            </button>
          </div>

          {/* Kad Kebenaran Bluetooth */}
          <div className="bg-white border border-violet-200/85 rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#262247]">
                <Bluetooth className="w-3.5 h-3.5 text-indigo-700" />
                <span>Kebenaran Bluetooth (OBD ELM)</span>
              </div>
              <div className="text-[11px] text-[#57507A]">
                Status:{' '}
                <span
                  className={
                    btPermission === 'granted'
                      ? 'text-emerald-700 font-semibold'
                      : btPermission === 'unsupported'
                      ? 'text-rose-700 font-semibold'
                      : 'text-amber-700 font-semibold'
                  }
                >
                  {btPermission === 'granted'
                    ? 'Dibenarkan (Aktif ✓)'
                    : btPermission === 'unsupported'
                    ? 'Guna App Android'
                    : 'Menunggu Sambungan'}
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#6B648F]">
                Peranti: {btDeviceName}
              </div>
            </div>
            <button
              type="button"
              onClick={connectBluetoothELM}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer shrink-0 ${
                btPermission === 'granted'
                  ? 'bg-indigo-100/90 text-indigo-800 border border-indigo-300 hover:bg-indigo-200/80'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {btPermission === 'granted' ? 'Tukar Peranti' : 'Benarkan Bluetooth'}
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* 2. KONSOL PENGIMBAS ELM327 (LIVE TERMINAL & SIMULATOR CAR SCANNER) */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2">
            <Terminal className="w-4 h-4 text-sky-700" />
            <span>Konsol Diagnostik ELM327 Car Scanner</span>
          </h3>
          <p className="text-[11px] text-[#57507A]">
            Sambung ke perkakasan ELM327 atau gunakan simulator pengimbasan ECU
            langsung.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={connectBluetoothELM}
            id="btnBluetoothELM"
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Bluetooth className="w-3.5 h-3.5" />
            <span>Sambung ELM327</span>
          </button>
          <button
            type="button"
            onClick={runECUScanSimulator}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Imbas ECU (Scan)</span>
          </button>
          <button
            type="button"
            onClick={clearECUCodes}
            className="bg-rose-700 hover:bg-rose-600 text-white text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Padam Kod (Clear)</span>
          </button>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="bg-[#1E1B3A] p-3.5 rounded-xl border border-violet-300/60 font-mono shadow-inner text-xs space-y-1">
        <div className="flex justify-between items-center text-[10px] text-violet-300 border-b border-violet-500/30 pb-1 mb-2">
          <span>OBD-II PROTOCOL: ISO 15765-4 (CAN 11/500)</span>
          <span id="elmStatusText" className={elmStatusColor}>
            {elmStatusText}
          </span>
        </div>
        <div
          id="elmLogWindow"
          ref={elmLogWindowRef}
          className="h-28 overflow-y-auto space-y-1 text-violet-100 text-[11px]"
        >
          <p className="text-violet-300/80">
            &gt; Sistem Sedia. Sambungkan penderia ELM327 atau klik &apos;Imbas
            ECU&apos; untuk mula membaca unit kawalan enjin...
          </p>
          {elmLogs.map((log) => (
            <p key={log.id} className={`text-[11px] font-mono ${log.color}`}>
              <span className="text-violet-400">[{log.time}]</span>{' '}
              <strong>{log.sender}:</strong> {log.message}
            </p>
          ))}
        </div>
      </div>

      {/* Paparan Parameter Langsung (Live Gauge Dashboard) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs tabular-nums">
        <div className="bg-[#F6F2FF] p-2.5 rounded-xl border border-violet-200/85">
          <span className="text-[#6B648F] text-[10px] block">RPM Enjin</span>
          <span id="liveRPM" className="text-sky-700 font-bold text-sm font-mono">
            {liveRPM}
          </span>
        </div>
        <div className="bg-[#F6F2FF] p-2.5 rounded-xl border border-violet-200/85">
          <span className="text-[#6B648F] text-[10px] block">
            Suhu Bahan Pendingin (ECT)
          </span>
          <span
            id="liveCoolant"
            className="text-emerald-700 font-bold text-sm font-mono"
          >
            {liveCoolant}
          </span>
        </div>
        <div className="bg-[#F6F2FF] p-2.5 rounded-xl border border-violet-200/85">
          <span className="text-[#6B648F] text-[10px] block">Voltan Bateri (ECU)</span>
          <span
            id="liveBattery"
            className="text-amber-700 font-bold text-sm font-mono"
          >
            {liveBattery}
          </span>
        </div>
        <div className="bg-[#F6F2FF] p-2.5 rounded-xl border border-violet-200/85">
          <span className="text-[#6B648F] text-[10px] block">Status Lampu MIL</span>
          <span id="liveMIL" className={liveMILColor}>
            {liveMIL}
          </span>
        </div>
      </div>
    </div>

    {/* 3. KOTAK CARIAN PANTAS & PANGKALAN DATA KOD OBD (BULETIN IB:419) */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2">
            <Search className="w-4 h-4 text-amber-700" />
            <span>Pangkalan Data Kod Masalah Diagnostik (DTC Search)</span>
          </h3>
          <p className="text-[11px] text-[#57507A]">
            Taip nombor kod (cth: P0122, P0217) atau nama komponen untuk diagnosis
            segera.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            id="obdSearchInput"
            value={obdSearch}
            onChange={(e) => setObdSearch(e.target.value)}
            placeholder="Cari kod (cth: P0130, Bateri)..."
            className="w-full bg-[#F6F2FF] border border-violet-300/80 rounded-xl pl-3 pr-9 py-1.5 text-xs text-[#262247] placeholder-[#8881AB] focus:outline-none focus:border-amber-500"
          />
          <Search className="w-3.5 h-3.5 text-[#6B648F] absolute right-3 top-2" />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(
          [
            'Semua',
            'Sensor Udara & Suhu',
            'Bahan Api & Pencucuhan',
            'Kitaran Ekzos & Emisi',
            'Casis, ABS & Voltan',
          ] as const
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setObdCategory(cat)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
              obdCategory === cat
                ? 'bg-amber-300 text-[#1E1B3A] font-semibold'
                : 'bg-[#F6F2FF] text-[#57507A] border border-violet-200/85 hover:text-[#1E1B3A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto max-h-[450px] border border-violet-200/85 rounded-xl">
        <table className="w-full text-xs text-left border-collapse min-w-[750px]">
          <thead className="sticky top-0 bg-[#F6F2FF] text-[#3D375E] border-b border-violet-200/85 z-10">
            <tr>
              <th className="p-2.5 border-r border-violet-200/85 w-24">Kod DTC</th>
              <th className="p-2.5 border-r border-violet-200/85 w-44">
                Komponen & Maksud
              </th>
              <th className="p-2.5 border-r border-violet-200/85 w-44">Punca Ralat</th>
              <th className="p-2.5 border-r border-violet-200/85 w-48">
                Simptom & Kesan Enjin
              </th>
              <th className="p-2.5">Tindakan & Pemeriksaan</th>
            </tr>
          </thead>
          <tbody id="obdTableBody" className="divide-y divide-violet-200/70 text-[#3D375E]">
            {filteredObdList.map((row) => (
              <tr key={row.code} className="hover:bg-[#F9F7FF]">
                <td className="p-2.5 border-r border-violet-200/85 font-mono text-amber-700 font-bold">
                  {row.code}
                </td>
                <td className="p-2.5 border-r border-violet-200/85 font-semibold text-[#262247]">
                  {row.component}
                </td>
                <td className="p-2.5 border-r border-violet-200/85 text-rose-700">
                  {row.cause}
                </td>
                <td className="p-2.5 border-r border-violet-200/85 text-[#3D375E]">
                  {row.symptoms}
                </td>
                <td className="p-2.5 text-[#57507A]">{row.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredObdList.length === 0 && (
        <p
          id="noObdResult"
          className="text-center text-xs text-rose-700 py-3 font-medium"
        >
          Tiada kod yang sepadan dengan carian anda.
        </p>
      )}
    </div>

    {/* 4. JADUAL KOD KELIP (FLASH CODE / SISTEM SYM KHAS) */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
      <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2 border-b border-violet-200/85 pb-2">
        <Lightbulb className="w-4 h-4 text-amber-700" />
        <span>Jadual Kod Kelipan Lampu Amaran (Flash Code EFI SYM)</span>
      </h3>
      <p className="text-xs text-[#57507A]">
        Jika tiada alat imbasan OBD-II, kod boleh dibaca secara manual melalui bilangan
        kelipan lampu penunjuk enjin (MIL) pada panel meter:
      </p>

      <div className="overflow-x-auto border border-violet-200/85 rounded-xl">
        <table className="w-full text-xs text-left border-collapse min-w-[600px]">
          <thead className="bg-[#F6F2FF] text-[#57507A] uppercase text-[10px] border-b border-violet-200/85">
            <tr>
              <th className="p-2 border-r border-violet-200/85 w-20 text-center">
                Flash Code
              </th>
              <th className="p-2 border-r border-violet-200/85 w-24">Kod DTC</th>
              <th className="p-2 border-r border-violet-200/85 w-44">Mesej Masalah</th>
              <th className="p-2">Operasi & Prosedur Penyelesaian</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-200/70 text-[#3D375E]">
            {SYM_FLASH_CODES.map((fc) => (
              <tr
                key={fc.flashCode}
                className={`hover:bg-[#F9F7FF] ${
                  fc.isCritical ? 'bg-rose-50/90' : ''
                }`}
              >
                <td
                  className={`p-2 text-center font-bold border-r border-violet-200/85 ${
                    fc.isCritical ? 'text-rose-700' : 'text-amber-700'
                  }`}
                >
                  {fc.flashCode}
                </td>
                <td className="p-2 font-mono font-bold text-amber-700 border-r border-violet-200/85">
                  {fc.dtcCode}
                </td>
                <td
                  className={`p-2 font-semibold border-r border-violet-200/85 ${
                    fc.isCritical ? 'text-rose-700' : 'text-[#262247]'
                  }`}
                >
                  {fc.message}
                </td>
                <td className="p-2">{fc.procedure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  );
}
