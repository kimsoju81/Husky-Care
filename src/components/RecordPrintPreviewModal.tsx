import React, { useState } from 'react';
import { Printer, FileText, FileDown, X } from 'lucide-react';
import { MaintenanceRecordRow, OwnerProfile } from '../data/huskyData';
import { exportRecordSheetToDocx, exportRecordSheetToDoc } from '../utils/recordExport';

export const BRAND_LOGO_URL =
  '/assets/aistudio/Screenshot_2026-11-09-15-06-04-680_com.android.chrome-edit_79cd0641.jpg';

interface RecordPrintSheetProps {
  ownerProfile: OwnerProfile;
  rows: (MaintenanceRecordRow & { periodKey?: string })[];
  periodLabel: string;
}

/**
 * Dokumen A4 bersih yang hanya mengandungi Repair & Maintenance Record Sheet
 * (digunakan dalam Pratonton Cetak dan Cetakan PDF).
 */
export function RecordPrintDocument({
  ownerProfile,
  rows,
  periodLabel,
}: RecordPrintSheetProps) {
  const todayDisplay = new Date().toLocaleDateString('ms-MY', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="bg-white text-slate-900 p-6 sm:p-8 rounded-xl border border-slate-300 shadow-sm print:shadow-none print:border-0 print:p-0 print:rounded-none">
      {/* Header Rasmi Dokumen */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-slate-900 pb-4 mb-5">
        <div className="flex items-center gap-3.5">
          <img
            src={BRAND_LOGO_URL}
            alt="SYM Husky Malaysia Logo"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-full object-cover border border-slate-300 shrink-0"
          />
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-slate-900 leading-tight font-display">
              Repair &amp; Maintenance Record Sheet
            </h1>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">
              SYM Husky Care App — Log Penyelenggaraan Rasmi Pemilik
            </p>
          </div>
        </div>

        <div className="text-right text-xs text-slate-700 shrink-0 space-y-0.5">
          <div>
            <span className="font-semibold text-slate-500">Tempoh Rekod:</span>{' '}
            <span className="font-mono font-bold text-slate-900">{periodLabel}</span>
          </div>
          <div>
            <span className="font-semibold text-slate-500">Tarikh Cetak:</span>{' '}
            <span className="font-medium text-slate-800">{todayDisplay}</span>
          </div>
        </div>
      </div>

      {/* Maklumat Motosikal & Pemilik */}
      <table className="w-full text-xs border-collapse mb-5">
        <tbody>
          <tr>
            <td className="border border-slate-400 bg-slate-100 font-bold px-3 py-2 w-[18%]">
              Model Code
            </td>
            <td className="border border-slate-400 px-3 py-2 w-[32%] font-medium">
              {ownerProfile.modelCode || 'SYM Husky ADV 150'}
            </td>
            <td className="border border-slate-400 bg-slate-100 font-bold px-3 py-2 w-[18%]">
              VIN / Casis
            </td>
            <td className="border border-slate-400 px-3 py-2 w-[32%] font-mono">
              {ownerProfile.vinNumber || '—'}
            </td>
          </tr>
          <tr>
            <td className="border border-slate-400 bg-slate-100 font-bold px-3 py-2">
              Customer Name
            </td>
            <td className="border border-slate-400 px-3 py-2 font-medium">
              {ownerProfile.customerName || '—'}
            </td>
            <td className="border border-slate-400 bg-slate-100 font-bold px-3 py-2">TEL</td>
            <td className="border border-slate-400 px-3 py-2 font-mono">
              {ownerProfile.telNumber || '—'}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Jadual Rekod Penyelenggaraan Sahaja */}
      <table className="w-full text-xs border-collapse tabular-nums">
        <thead>
          <tr className="bg-slate-200 text-slate-900 font-bold text-center">
            <th className="border border-slate-400 p-2 w-10">NO.</th>
            <th className="border border-slate-400 p-2 w-24">Mileage (KM)</th>
            <th className="border border-slate-400 p-2 w-28">Date</th>
            <th className="border border-slate-400 p-2 w-48">Item (Repair / Maint.)</th>
            <th className="border border-slate-400 p-2">Situation Description</th>
            <th className="border border-slate-400 p-2 w-32">Personnel Signature</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="border border-slate-400 p-6 text-center text-slate-500 italic"
              >
                Tiada rekod penyelenggaraan dimasukkan bagi tempoh ini.
              </td>
            </tr>
          ) : (
            rows.map((row, idx) => (
              <tr key={`${row.periodKey || 'cur'}-${row.id}`}>
                <td className="border border-slate-400 p-2 text-center font-mono font-semibold">
                  {idx + 1}
                </td>
                <td className="border border-slate-400 p-2 text-center font-mono">
                  {row.mileage || '—'}
                </td>
                <td className="border border-slate-400 p-2 text-center font-mono">
                  {row.date || '—'}
                </td>
                <td className="border border-slate-400 p-2 font-medium">
                  {row.item || '—'}
                </td>
                <td className="border border-slate-400 p-2 text-slate-700">
                  {row.description || '—'}
                </td>
                <td className="border border-slate-400 p-2 text-center">
                  {row.signature || '—'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Ringkasan & Pengesahan */}
      <div className="mt-6 pt-3 border-t border-slate-300 flex items-center justify-between text-[11px] text-slate-600">
        <span>Jumlah Rekod: {rows.length}</span>
        <span>Dokumen dijana daripada SYM Husky Care App</span>
      </div>
    </div>
  );
}

interface RecordPrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerProfile: OwnerProfile;
  rows: (MaintenanceRecordRow & { periodKey?: string })[];
  periodLabel: string;
  fileSuffix: string;
  triggerToast: (msg: string) => void;
}

export function RecordPrintPreviewModal({
  isOpen,
  onClose,
  ownerProfile,
  rows,
  periodLabel,
  fileSuffix,
  triggerToast,
}: RecordPrintPreviewModalProps) {
  const [exportingDocx, setExportingDocx] = useState(false);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadDocx = async () => {
    setExportingDocx(true);
    try {
      const filename = await exportRecordSheetToDocx(
        ownerProfile,
        rows,
        periodLabel,
        fileSuffix
      );
      triggerToast(`Fail Word (.docx) dimuat turun: ${filename}`);
    } catch {
      triggerToast('Gagal menjana fail .docx. Sila cuba muat turun .doc.');
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadDoc = () => {
    const filename = exportRecordSheetToDoc(ownerProfile, rows, periodLabel, fileSuffix);
    triggerToast(`Fail Word (.doc) dimuat turun: ${filename}`);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#1E1B3A]/60 backdrop-blur-xs flex flex-col items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF7FF] border border-violet-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bar Kawalan Pratonton Cetak */}
        <div className="bg-white border-b border-violet-200 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base text-[#1E1B3A]">
              Pratonton Cetak — Repair &amp; Maintenance Record Sheet
            </h3>
            <p className="text-xs text-[#57507A]">
              Hanya jadual rekod penyelenggaraan ini sahaja akan dicetak (PDF) atau dimuat turun (DOCX/DOC).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>

            <button
              type="button"
              disabled={exportingDocx}
              onClick={handleDownloadDocx}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{exportingDocx ? 'Menjana...' : 'Muat Turun .DOCX'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadDoc}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-900 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>.DOC</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratonton cetak"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F6F2FF] hover:bg-violet-200/80 text-[#3F3A5E] border border-violet-200 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Kawasan Pratonton Kertas A4 */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-violet-100/50">
          <div className="max-w-[800px] mx-auto">
            <RecordPrintDocument
              ownerProfile={ownerProfile}
              rows={rows}
              periodLabel={periodLabel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
