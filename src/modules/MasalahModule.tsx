import React from 'react';
import { AlertTriangle, ShoppingCart, Video, Wrench } from 'lucide-react';
import { TROUBLESHOOTING_LIST } from '../data/huskyData';

export function MasalahModule() {
  return (
  <div id="tab-masalah" className="tab-content space-y-5">
    {/* KAD PENGENALAN & ALAT PENGIMBAS (OBD SCANNER) */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 mb-4 gap-2">
        <h2 className="text-base font-bold text-rose-700 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          <span>Penyelesaian Masalah Lazim (SYM Husky 150 Common Issues)</span>
        </h2>
        <span className="text-xs bg-rose-100/90 text-rose-800 border border-rose-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          Tips Komuniti & Pengalaman Penunggang
        </span>
      </div>

      <p className="text-xs text-[#3D375E] leading-relaxed mb-3">
        Senarai komprehensif isu operasi yang kerap dihadapi oleh pemilik SYM Husky 150
        di Malaysia berserta diagnosis punca, langkah pembaikan segera, dan tips
        pencegahan jangka panjang.
      </p>

      {/* Banner Imbasan Alat OBD Bajet */}
      <div className="bg-[#F6F2FF] p-3.5 rounded-xl border border-violet-200/85 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="font-bold text-amber-700 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            <span>Alat Imbasan OBD-II Bajet (RM30+)</span>
          </span>
          <p className="text-[#57507A] text-[11px]">
            Gunakan pengimbas OBD-II mini + adapter Euro5 6-pin untuk semak & padam kod
            ralat ECU sendiri dari telefon.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://s.shopee.com.my/1gJFAHbqDY"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-3 py-1.5 rounded-lg transition text-[11px] flex items-center gap-1.5"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Beli di Shopee</span>
          </a>
          <a
            href="https://vt.tiktok.com/ZS9Dt2RCqXTH7-1tX60/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-violet-100/90 hover:bg-violet-200/80 text-[#262247] border border-violet-300/80 font-semibold px-3 py-1.5 rounded-lg transition text-[11px] flex items-center gap-1.5"
          >
            <Video className="w-3.5 h-3.5" />
            <span>Panduan TikTok</span>
          </a>
        </div>
      </div>
    </div>

    {/* GRID 10 MASALAH LAZIM & CARA ATASI */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
      {TROUBLESHOOTING_LIST.map((issue) => (
        <div
          key={issue.id}
          className="bg-white border border-violet-200/85 rounded-2xl p-4 shadow-sm shadow-violet-200/50 space-y-2.5 flex flex-col justify-between"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-violet-200/85 pb-2 gap-2">
              <h3 className="font-bold text-[#1E1B3A] flex items-center gap-2">
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center text-[10px] shrink-0 ${issue.numStyle}`}
                >
                  {issue.num}
                </span>
                <span>{issue.title}</span>
              </h3>
              <span className={`text-[10px] font-medium shrink-0 ${issue.tagColor}`}>
                {issue.tag}
              </span>
            </div>

            {issue.extraHtmlType === 'oil-gearbox' ? (
              <p className="text-[#3D375E] leading-relaxed">
                <strong>Kekerapan Penukaran:</strong>
                <br />• <strong>Minyak Hitam (10W-30):</strong> Tukar setiap 2,000 km –
                3,000 km (bergantung jenis semi/fully synthetic dan beban kelajuan).
                <br />• <strong>Minyak Gearbox (85W-140):</strong> Tukar setiap 6,000 km
                – 8,000 km (setiap 2 kali servis minyak hitam).
              </p>
            ) : (
              <>
                <p className="text-[#3D375E] leading-relaxed">
                  <strong>Punca:</strong> {issue.cause}
                </p>
                {issue.solution && (
                  <p className="text-[#57507A] leading-relaxed">
                    <strong>Cara Selesai:</strong> {issue.solution}
                  </p>
                )}
              </>
            )}
          </div>

          <div
            className={`bg-[#F6F2FF] p-2.5 rounded-lg border border-violet-200/85 text-[11px] leading-relaxed ${issue.tipColor}`}
          >
            <strong>Tips & Trik:</strong> {issue.tip}
          </div>
        </div>
      ))}
    </div>
  </div>
  );
}
