import React from 'react';
import {
  Wrench,
  Search,
  ShoppingCart,
  Video,
  Plug,
  Lock,
  Scale,
  Zap,
  SlidersHorizontal,
} from 'lucide-react';
import { ACCESSORIES_LIST } from '../data/huskyData';

export interface AksesoriModuleProps {
  accessoryCategory: string;
  setAccessoryCategory: (val: string) => void;
  accessorySearch: string;
  setAccessorySearch: (val: string) => void;
  spotlightWatts: number;
  setSpotlightWatts: (val: number) => void;
  usbActive: boolean;
  setUsbActive: (val: boolean) => void;
  tpmsActive: boolean;
  setTpmsActive: (val: boolean) => void;
}

export function AksesoriModule({
  accessoryCategory,
  setAccessoryCategory,
  accessorySearch,
  setAccessorySearch,
  spotlightWatts,
  setSpotlightWatts,
  usbActive,
  setUsbActive,
  tpmsActive,
  setTpmsActive,
}: AksesoriModuleProps) {
  return (
  <div id="tab-aksesori" className="tab-content space-y-5">
    {/* KAD HEADER & KOTAK CARIAN AKSESORI */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 mb-4 gap-2">
        <h2 className="text-base font-bold text-fuchsia-700 flex items-center gap-2">
          <Wrench className="w-5 h-5" />
          <span>Katalog Aksesori & Naiktaraf (Upgrades) SYM Husky 150</span>
        </h2>
        <span className="text-xs bg-fuchsia-100/90 text-fuchsia-800 border border-fuchsia-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          One-Stop Kompilasi Aksesori
        </span>
      </div>

      <p className="text-xs text-[#3D375E] leading-relaxed mb-4">
        Koleksi lengkap aksesori utiliti, perlindungan, sistem pencahayaan, kosmetik,
        serta perkakasan keselamatan khusus untuk pemilik skuter SYM Husky 150 di
        Malaysia berserta pautan terus ke Shopee dan video panduan TikTok.
      </p>

      {/* Carian & Penapis Kategori Pantas */}
      <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <input
            type="text"
            id="accessorySearchInput"
            value={accessorySearch}
            onChange={(e) => setAccessorySearch(e.target.value)}
            placeholder="Cari aksesori (cth: Crash Bar, Monoshock, Box)..."
            className="w-full bg-[#F6F2FF] border border-violet-300/80 rounded-xl pl-3 pr-9 py-2 text-xs text-[#262247] placeholder-[#8881AB] focus:outline-none focus:border-fuchsia-500"
          />
          <Search className="w-3.5 h-3.5 text-[#6B648F] absolute right-3 top-2.5" />
        </div>

        <div className="flex flex-wrap gap-1.5 pb-1 sm:pb-0 text-xs text-[#3D375E]">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'Perlindungan', label: 'Perlindungan' },
              { id: 'Utiliti', label: 'Utiliti' },
              { id: 'Prestasi', label: 'Prestasi' },
              { id: 'Pencahayaan', label: 'Lampu' },
              { id: 'Kosmetik', label: 'Kosmetik & Alat' },
            ] as const
          ).map((btn) => {
            const isActive = accessoryCategory === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setAccessoryCategory(btn.id)}
                className={`px-2.5 py-1 rounded-lg border transition cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-fuchsia-400 bg-fuchsia-100/80 text-fuchsia-800 font-semibold'
                    : 'border-violet-200/85 bg-[#F6F2FF] hover:border-violet-300/80 text-[#3D375E]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>

    {/* GRID SENARAI AKSESORI LENGKAP */}
    {(() => {
      const q = accessorySearch.toLowerCase().trim();
      const filteredAcc = ACCESSORIES_LIST.filter((item) => {
        const matchesCategory =
          accessoryCategory === 'all' || item.cat === accessoryCategory;
        const matchesSearch =
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.cat.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
      });

      if (filteredAcc.length === 0) {
        return (
          <p className="text-center text-xs text-rose-700 py-4 font-medium bg-white border border-violet-200/85 rounded-2xl">
            Tiada aksesori dijumpai bagi carian tersebut.
          </p>
        );
      }

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {filteredAcc.map((item) => (
            <div
              key={item.id}
              className="bg-[#F6F2FF] p-4 rounded-xl border border-violet-200/85 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-fuchsia-700 uppercase tracking-wide bg-fuchsia-100/80 border border-fuchsia-300/90 px-2 py-0.5 rounded-md">
                    {item.cat}
                  </span>
                </div>
                <h3 className="font-bold text-[#1E1B3A] text-xs mt-1">{item.name}</h3>
                <p className="text-[#57507A] text-[11px] leading-relaxed mt-1">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-violet-200/70">
                <a
                  href={item.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-3 py-1.5 rounded-lg transition text-[11px] flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Shopee</span>
                </a>
                {item.tiktok && item.tiktok.trim() !== '' && (
                  <a
                    href={item.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-violet-100/90 text-[#3D375E] border border-violet-300/80 font-semibold px-2.5 py-1.5 rounded-lg transition text-[11px] flex items-center gap-1.5"
                  >
                    <Video className="w-3.5 h-3.5 text-[#262247]" />
                    <span>Video</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      );
    })()}

    {/* Pengira Beban Spotlight */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-4 space-y-3 text-xs shadow-sm shadow-violet-200/50">
      <div className="flex items-center justify-between">
        <span className="font-bold text-[#262247] flex items-center gap-1.5">
          <SlidersHorizontal className="w-4 h-4 text-fuchsia-700" />
          <span>Pengira Beban Elektrik Aksesori (Spotlight + USB):</span>
        </span>
        <span className="font-mono text-[#57507A]">Had Disyorkan: ≤ 85W</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        <div>
          <div className="flex justify-between mb-1">
            <span>Spotlight:</span>
            <strong className="font-mono text-fuchsia-700">{spotlightWatts}W</strong>
          </div>
          <input
            type="range"
            min="0"
            max="120"
            step="10"
            value={spotlightWatts}
            onChange={(e) => setSpotlightWatts(parseInt(e.target.value, 10))}
            className="w-full accent-fuchsia-600 cursor-pointer"
          />
        </div>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={usbActive}
              onChange={(e) => setUsbActive(e.target.checked)}
              className="accent-fuchsia-600"
            />
            <span>Pengecas USB (+18W)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={tpmsActive}
              onChange={(e) => setTpmsActive(e.target.checked)}
              className="accent-fuchsia-600"
            />
            <span>TPMS / Dashcam (+10W)</span>
          </label>
        </div>
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-lg p-2.5 tabular-nums">
          {(() => {
            const total =
              spotlightWatts + (usbActive ? 18 : 0) + (tpmsActive ? 10 : 0);
            return (
              <div>
                <div>
                  Jumlah: <strong className="font-mono">{total} Watt</strong>
                </div>
                <div
                  className={`text-[11px] font-semibold mt-0.5 ${
                    total <= 85 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {total <= 85
                    ? 'Selamat untuk sistem pengecasan'
                    : 'Melebihi had selamat (>85W)'}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  </div>
  );
}
