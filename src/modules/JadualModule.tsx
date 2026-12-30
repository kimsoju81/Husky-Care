import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Printer,
  ListFilter,
  Bell,
  Plus,
  Search,
  FileText,
} from 'lucide-react';
import {
  QUICK_SPECS_SUMMARY,
  SERVICE_PRESETS,
  PERIODIC_SCHEDULE_LIST,
  MaintenanceRecordRow,
  OwnerProfile,
} from '../data/huskyData';
import { enableServiceNotifications } from '../utils/pwa';
import {
  RecordPrintPreviewModal,
  RecordPrintDocument,
} from '../components/RecordPrintPreviewModal';
import { exportRecordSheetToDocx } from '../utils/recordExport';

export interface JadualModuleProps {
  periodMonthYear: string;
  setPeriodMonthYear: (val: string) => void;
  ownerProfile: OwnerProfile;
  updateOwnerField: (field: keyof OwnerProfile, value: string) => void;
  displayedRecordRows: (MaintenanceRecordRow & { periodKey?: string })[];
  showAllRecords: boolean;
  setShowAllRecords: (val: boolean) => void;
  allHistoricalRecords: (MaintenanceRecordRow & { periodKey: string })[];
  saveStatus: 'Disimpan secara automatik ✓' | 'Menyimpan...';
  addRecordRow: () => void;
  applyServicePreset: (preset: (typeof SERVICE_PRESETS)[number]) => void;
  updateRecordRow: (
    id: string,
    field: keyof MaintenanceRecordRow,
    value: string,
    targetPeriodKey?: string
  ) => void;
  deleteRecordRow: (id: string, targetPeriodKey?: string) => void;
  exportToCsv: () => void;
  scheduleSearch: string;
  setScheduleSearch: (val: string) => void;
  scheduleCodeFilter: 'ALL' | 'I' | 'C' | 'R' | 'L';
  setScheduleCodeFilter: (val: 'ALL' | 'I' | 'C' | 'R' | 'L') => void;
  filteredPeriodicList: typeof PERIODIC_SCHEDULE_LIST;
  renderScheduleCode: (code: string) => React.ReactNode;
  triggerToast: (msg: string) => void;
}

export function JadualModule({
  periodMonthYear,
  setPeriodMonthYear,
  ownerProfile,
  updateOwnerField,
  displayedRecordRows,
  showAllRecords,
  setShowAllRecords,
  allHistoricalRecords,
  saveStatus,
  addRecordRow,
  applyServicePreset,
  updateRecordRow,
  deleteRecordRow,
  exportToCsv,
  scheduleSearch,
  setScheduleSearch,
  scheduleCodeFilter,
  setScheduleCodeFilter,
  filteredPeriodicList,
  renderScheduleCode,
  triggerToast,
}: JadualModuleProps) {
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const periodLabel = showAllRecords
    ? 'Semua Rekod Servis (Awal hingga Terkini)'
    : periodMonthYear;
  const fileSuffix = showAllRecords ? 'Semua-Rekod' : periodMonthYear;

  // Baris bersih untuk pratonton cetak / PDF / DOCX (elakkan baris kosong jika terdapat rekod terisi)
  const printableRows = displayedRecordRows.filter(
    (r) =>
      r.mileage.trim() !== '' ||
      r.date.trim() !== '' ||
      r.item.trim() !== '' ||
      r.description.trim() !== '' ||
      r.signature.trim() !== ''
  );
  const rowsForOutput = printableRows.length > 0 ? printableRows : displayedRecordRows;

  return (
  <div id="tab-jadual" className="tab-content space-y-6">
    {/* KAWASAN CETAKAN KHUSUS: Hanya Repair & Maintenance Record Sheet sahaja dicetak */}
    <div id="record-sheet-print-only" className="hidden print:block">
      <RecordPrintDocument
        ownerProfile={ownerProfile}
        rows={rowsForOutput}
        periodLabel={periodLabel}
      />
    </div>

    {/* MODAL PRATONTON CETAK (PRINT PREVIEW) SEBELUM CETAK PDF / MUAT TURUN DOCX / DOC */}
    <RecordPrintPreviewModal
      isOpen={showPrintPreview}
      onClose={() => setShowPrintPreview(false)}
      ownerProfile={ownerProfile}
      rows={rowsForOutput}
      periodLabel={periodLabel}
      fileSuffix={fileSuffix}
      triggerToast={triggerToast}
    />

    {/* BAHAGIAN 1: JADUAL REKOD PENYELENGGARAAN (DI ATAS SEKALI) */}
    <div className="no-print bg-white border border-violet-200/85 rounded-2xl p-5 sm:p-6 shadow-sm shadow-violet-200/50">
      <div className="border-b border-violet-200/85 pb-4 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#1E1B3A] flex items-center gap-2 font-display">
            <FileSpreadsheet className="w-5 h-5 text-sky-700 shrink-0" />
            <span>Repair & Maintenance Record Sheet</span>
          </h2>
          <p className="text-xs text-[#57507A] mt-0.5">
            Log Penyelenggaraan Autosave Mengikut Bulan & Tahun
          </p>
        </div>

        {/* Pemilih Bulan & Tahun untuk Autosave */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2.5 bg-[#F6F2FF] border border-violet-200/85 px-3 py-2 rounded-xl">
            <label
              htmlFor="periodPicker"
              className="text-xs font-semibold text-[#3D375E]"
            >
              Tetapan Rekod:
            </label>
            <input
              type="month"
              id="periodPicker"
              value={periodMonthYear}
              onChange={(e) => setPeriodMonthYear(e.target.value)}
              className="border border-violet-200/85 rounded px-2 py-0.5 text-xs bg-white font-mono font-semibold text-sky-700 focus:outline-none focus:border-sky-500 cursor-pointer"
            />
            <span
              id="saveStatus"
              className={`text-xs font-semibold px-1.5 ${
                saveStatus === 'Menyimpan...' ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              {saveStatus}
            </span>
          </div>

          <button
            type="button"
            onClick={exportToCsv}
            className="no-print px-3 py-2 rounded-xl border border-violet-200/85 bg-[#F6F2FF] hover:border-sky-400/80 text-xs text-sky-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

          <button
            type="button"
            onClick={async () => {
              try {
                const filename = await exportRecordSheetToDocx(
                  ownerProfile,
                  rowsForOutput,
                  periodLabel,
                  fileSuffix
                );
                triggerToast(`Fail Word (.docx) dimuat turun: ${filename}`);
              } catch {
                triggerToast('Gagal menjana fail .docx.');
              }
            }}
            title="Muat turun Repair & Maintenance Record Sheet dalam format Word (.docx)"
            className="no-print px-3 py-2 rounded-xl border border-violet-200/85 bg-[#F6F2FF] hover:border-indigo-400 text-xs text-indigo-700 font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>DOCX</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPrintPreview(true)}
            title="Buka Pratonton Cetak (PDF / DOCX / DOC) bagi Repair & Maintenance Record Sheet sahaja"
            className="no-print px-3 py-2 rounded-xl border border-violet-300 bg-violet-100/80 hover:bg-violet-200/80 text-xs font-semibold text-violet-900 flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Pratonton &amp; Cetak</span>
          </button>

          <button
            type="button"
            id="btnShowAllRecords"
            onClick={() => {
              const next = !showAllRecords;
              setShowAllRecords(next);
              triggerToast(
                next
                  ? 'Memaparkan semua rekod servis dari awal hingga terkini.'
                  : `Kembali ke paparan rekod bulan ${periodMonthYear}.`
              );
            }}
            className={`no-print px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition ${
              showAllRecords
                ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                : 'border-sky-400/80 bg-sky-100/80 hover:bg-sky-200/80 text-sky-800'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span>{showAllRecords ? 'Papar Semua (Aktif)' : 'Papar Semua'}</span>
          </button>

          <button
            type="button"
            id="btnEnablePushReminder"
            onClick={async () => {
              const res = await enableServiceNotifications();
              triggerToast(res.message);
            }}
            title="Aktifkan Notifikasi Peringatan Servis (Web Push & Periodic Sync)"
            className="no-print px-3 py-2 rounded-xl border border-violet-200/85 bg-[#F6F2FF] hover:border-emerald-400 text-xs text-emerald-700 flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Notifikasi</span>
          </button>
        </div>
      </div>

      {/* Maklumat Motosikal & Pemilik */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm mb-5 bg-[#F7F4FF] p-4 rounded-xl border border-violet-200/85">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3D375E] w-32 shrink-0">
            Model Code:
          </span>
          <input
            type="text"
            id="modelCode"
            value={ownerProfile.modelCode}
            onChange={(e) => updateOwnerField('modelCode', e.target.value)}
            placeholder="SYM Husky ADV 150"
            className="border-b border-dotted border-violet-300 bg-transparent flex-1 focus:outline-none focus:border-violet-500 text-[#1E1B3A] py-0.5"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3D375E] w-24 shrink-0">VIN:</span>
          <input
            type="text"
            id="vinNumber"
            value={ownerProfile.vinNumber}
            onChange={(e) => updateOwnerField('vinNumber', e.target.value)}
            placeholder="Nombor Casis"
            className="border-b border-dotted border-violet-300 bg-transparent flex-1 focus:outline-none focus:border-violet-500 text-[#1E1B3A] font-mono py-0.5"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3D375E] w-32 shrink-0">
            Customer Name:
          </span>
          <input
            type="text"
            id="customerName"
            value={ownerProfile.customerName}
            onChange={(e) => updateOwnerField('customerName', e.target.value)}
            placeholder="Nama Pemilik"
            className="border-b border-dotted border-violet-300 bg-transparent flex-1 focus:outline-none focus:border-violet-500 text-[#1E1B3A] py-0.5"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3D375E] w-24 shrink-0">TEL:</span>
          <input
            type="text"
            id="telNumber"
            value={ownerProfile.telNumber}
            onChange={(e) => updateOwnerField('telNumber', e.target.value)}
            placeholder="No. Telefon"
            className="border-b border-dotted border-violet-300 bg-transparent flex-1 focus:outline-none focus:border-violet-500 text-[#1E1B3A] font-mono py-0.5"
          />
        </div>
      </div>

      {/* Butang Pantas Templat Servis */}
      <div className="no-print mb-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] text-[#57507A] mr-1">Isi Pantas:</span>
        {SERVICE_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyServicePreset(preset)}
            className="text-[11px] px-2.5 py-1 rounded-lg border border-violet-200/85 bg-[#F6F2FF] hover:border-sky-400/80 hover:text-sky-900 text-[#3D375E] transition cursor-pointer whitespace-nowrap"
          >
            + {preset.label}
          </button>
        ))}
      </div>

      {/* Banner Status Mod "Papar Semua" */}
      {showAllRecords && (
        <div className="mb-3 bg-sky-100/80 border border-sky-300 rounded-xl px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-sky-800">
            <ListFilter className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              <strong>Mod Papar Semua Aktif:</strong> Memaparkan keseluruhan{' '}
              <strong>{displayedRecordRows.length}</strong> rekod servis yang dibuat
              dari awal hingga terkini merentasi semua bulan.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowAllRecords(false)}
            className="no-print text-[11px] font-semibold text-[#3D375E] hover:text-[#1E1B3A] bg-white border border-violet-300/80 px-2.5 py-1 rounded-lg w-fit cursor-pointer"
          >
            Kembali ke Bulan ({periodMonthYear})
          </button>
        </div>
      )}

      {/* Jadual Rekod */}
      <div className="overflow-x-auto border border-violet-200/85 rounded-xl">
        <table
          className="w-full text-left text-xs border-collapse min-w-[680px] tabular-nums"
          id="recordTable"
        >
          <thead>
            <tr className="bg-[#F6F2FF] text-[#3D375E] border-b border-violet-200/85 text-center font-bold">
              <th className="border-r border-violet-200/85 p-2.5 w-12">NO.</th>
              <th className="border-r border-violet-200/85 p-2.5 w-28">Mileage (KM)</th>
              <th className="border-r border-violet-200/85 p-2.5 w-36">Date</th>
              <th className="border-r border-violet-200/85 p-2.5 w-56">
                Item (Repair / Maint.)
              </th>
              <th className="border-r border-violet-200/85 p-2.5">Situation Description</th>
              <th className="border-r border-violet-200/85 p-2.5 w-36">
                Personnel Signature
              </th>
              <th className="p-2.5 w-14 no-print">Tindakan</th>
            </tr>
          </thead>
          <tbody id="recordTableBody" className="divide-y divide-violet-200/70">
            {displayedRecordRows.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-[#57507A]">
                  {showAllRecords ? (
                    <>
                      Tiada rekod servis dijumpai. Klik{' '}
                      <strong>+ Tambah Rekod Baru</strong> di bawah untuk memulakan log.
                    </>
                  ) : (
                    <>
                      Tiada rekod bagi bulan{' '}
                      <span className="font-mono text-sky-700">{periodMonthYear}</span>
                      . Klik <strong>+ Tambah Rekod Baru</strong> di bawah.
                    </>
                  )}
                </td>
              </tr>
            ) : (
              displayedRecordRows.map((row, idx) => (
                <tr
                  key={`${row.periodKey || periodMonthYear}-${row.id}`}
                  className="hover:bg-[#F8F5FF] transition-colors"
                >
                  <td className="p-2 border-r border-violet-200/85 text-center font-mono font-bold text-[#57507A]">
                    {idx + 1}
                  </td>
                  <td className="p-2 border-r border-violet-200/85">
                    <input
                      type="text"
                      value={row.mileage}
                      onChange={(e) =>
                        updateRecordRow(
                          row.id,
                          'mileage',
                          e.target.value,
                          row.periodKey
                        )
                      }
                      placeholder="cth: 5000"
                      className="w-full text-center bg-transparent focus:bg-white px-1.5 py-1 rounded focus:outline-none font-mono text-[#1E1B3A]"
                    />
                  </td>
                  <td className="p-2 border-r border-violet-200/85">
                    <input
                      type="date"
                      value={row.date}
                      onChange={(e) =>
                        updateRecordRow(row.id, 'date', e.target.value, row.periodKey)
                      }
                      className="w-full text-center bg-transparent focus:bg-white px-1.5 py-1 rounded focus:outline-none font-mono text-[#262247] text-xs"
                    />
                    {showAllRecords && row.periodKey && (
                      <span className="block text-center text-[10px] font-mono text-sky-700 mt-0.5">
                        Bulan: {row.periodKey}
                      </span>
                    )}
                  </td>
                  <td className="p-2 border-r border-violet-200/85">
                    <input
                      type="text"
                      value={row.item}
                      onChange={(e) =>
                        updateRecordRow(row.id, 'item', e.target.value, row.periodKey)
                      }
                      placeholder="Minyak Hitam / Bateri"
                      className="w-full bg-transparent focus:bg-white px-1.5 py-1 rounded focus:outline-none text-[#1E1B3A]"
                    />
                  </td>
                  <td className="p-2 border-r border-violet-200/85">
                    <input
                      type="text"
                      value={row.description}
                      onChange={(e) =>
                        updateRecordRow(
                          row.id,
                          'description',
                          e.target.value,
                          row.periodKey
                        )
                      }
                      placeholder="Keterangan keadaan..."
                      className="w-full bg-transparent focus:bg-white px-1.5 py-1 rounded focus:outline-none text-[#3D375E]"
                    />
                  </td>
                  <td className="p-2 border-r border-violet-200/85">
                    <input
                      type="text"
                      value={row.signature}
                      onChange={(e) =>
                        updateRecordRow(
                          row.id,
                          'signature',
                          e.target.value,
                          row.periodKey
                        )
                      }
                      placeholder="Nama/Tandatangan"
                      className="w-full text-center bg-transparent focus:bg-white px-1.5 py-1 rounded focus:outline-none text-[#3D375E]"
                    />
                  </td>
                  <td className="p-2 text-center no-print">
                    <button
                      type="button"
                      onClick={() => deleteRecordRow(row.id, row.periodKey)}
                      title="Padam baris"
                      className="text-rose-700 hover:text-rose-900 font-bold px-2 py-1 rounded hover:bg-rose-100/85 transition cursor-pointer"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 no-print">
        <button
          type="button"
          onClick={addRecordRow}
          className="bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Rekod Baru</span>
        </button>
        <div className="text-xs text-[#57507A]">
          *Sebarang perubahan data disimpan secara automatik ke memori penyemak imbas
          anda.
        </div>
      </div>
    </div>

    {/* BAHAGIAN 2: RINGKASAN SPESIFIKASI PANTAS (4 KAD) — Tidak dicetak */}
    <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {QUICK_SPECS_SUMMARY.map((card) => (
        <div
          key={card.title}
          className="bg-white p-4 rounded-xl border border-violet-200/85 shadow-sm space-y-1"
        >
          <h3 className={`font-bold text-sm ${card.accentClass}`}>{card.title}</h3>
          <p className="text-xs text-[#262247] font-medium">{card.spec}</p>
          <p className="text-[11px] text-[#57507A] pt-0.5">{card.subtext}</p>
        </div>
      ))}
    </div>

    {/* BAHAGIAN 3: 17. JADUAL PENYELENGGARAAN BERKALA (RUJUKAN MANUAL RASMI - 31 ITEM) — Tidak dicetak */}
    <div className="no-print bg-white border border-violet-200/85 rounded-2xl p-5 sm:p-6 shadow-sm shadow-violet-200/50">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#1E1B3A] mb-1">
            17. Jadual Penyelenggaraan Berkala (Rujukan Manual Rasmi)
          </h2>
          <p className="text-xs text-[#57507A]">
            Rujukan perbatuan bulanan 1,000 km (yang mana tiba dahulu).{' '}
            <span className="font-semibold text-[#3D375E]">Kod:</span>{' '}
            <span className="text-sky-700 font-semibold">
              I: Pemeriksaan/Pelarasan
            </span>{' '}
            | <span className="text-emerald-700 font-semibold">C: Pembersihan</span> |{' '}
            <span className="text-rose-700 font-semibold">R: Penggantian</span> |{' '}
            <span className="text-amber-700 font-semibold">L: Pelinciran</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#57507A] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={scheduleSearch}
              onChange={(e) => setScheduleSearch(e.target.value)}
              placeholder="Cari komponen..."
              className="bg-[#F6F2FF] border border-violet-200/85 rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-[#262247] focus:border-violet-500 focus:outline-none w-40"
            />
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#F6F2FF] border border-violet-200/85 rounded-lg">
            {(['ALL', 'I', 'C', 'R', 'L'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setScheduleCodeFilter(code)}
                className={`px-2 py-1 text-[11px] font-mono font-semibold rounded transition cursor-pointer whitespace-nowrap ${
                  scheduleCodeFilter === code
                    ? 'bg-violet-600 text-white'
                    : 'text-[#57507A] hover:text-[#1E1B3A]'
                }`}
              >
                {code === 'ALL' ? 'Semua (31)' : code}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto max-h-96 border border-violet-200/85 rounded-xl">
        <table className="w-full text-xs text-left border-collapse min-w-[680px] tabular-nums">
          <thead className="sticky top-0 bg-[#F6F2FF] text-[#262247] border-b border-violet-200/85">
            <tr>
              <th className="p-2.5 border-r border-violet-200/85 w-12 text-center">Item</th>
              <th className="p-2.5 border-r border-violet-200/85">Komponen</th>
              <th className="p-2.5 border-r border-violet-200/85 text-center">300 KM</th>
              <th className="p-2.5 border-r border-violet-200/85 text-center">
                1,000 KM (1 Bln)
              </th>
              <th className="p-2.5 border-r border-violet-200/85 text-center">
                3,000 KM (3 Bln)
              </th>
              <th className="p-2.5 border-r border-violet-200/85 text-center">
                6,000 KM (6 Bln)
              </th>
              <th className="p-2.5 border-r border-violet-200/85 text-center">
                12,000 KM (1 Thn)
              </th>
              <th className="p-2.5">Catatan Tambahan</th>
            </tr>
          </thead>
          <tbody
            id="maintenanceMatrixBody"
            className="divide-y divide-violet-200/70 text-[#3D375E]"
          >
            {filteredPeriodicList.map((row) => (
              <tr key={row.id} className="hover:bg-[#F8F5FF]">
                <td className="p-2 border-r border-violet-200/85 text-center font-mono text-[#57507A]">
                  {row.id}
                </td>
                <td className="p-2 border-r border-violet-200/85 font-medium text-[#1E1B3A]">
                  {row.item}
                </td>
                <td className="p-2 border-r border-violet-200/85 text-center">
                  {renderScheduleCode(row.k300)}
                </td>
                <td className="p-2 border-r border-violet-200/85 text-center">
                  {renderScheduleCode(row.k1000)}
                </td>
                <td className="p-2 border-r border-violet-200/85 text-center">
                  {renderScheduleCode(row.k3000)}
                </td>
                <td className="p-2 border-r border-violet-200/85 text-center">
                  {renderScheduleCode(row.k6000)}
                </td>
                <td className="p-2 border-r border-violet-200/85 text-center">
                  {renderScheduleCode(row.k12000)}
                </td>
                <td className="p-2 text-[#57507A]">{row.note || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  );
}
