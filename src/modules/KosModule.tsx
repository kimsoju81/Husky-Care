import React, { useState } from 'react';
import {
  Receipt,
  CheckSquare,
  Square,
  ChevronRight,
  Wrench,
  AlertTriangle,
  Plug,
  Lock,
  CheckCircle2,
  Scale,
} from 'lucide-react';
import { CostCategory, MAINTENANCE_COSTS_LIST } from '../data/huskyData';

export interface KosModuleProps {
  selectedCostIds: string[];
  toggleCostItem: (id: string) => void;
  selectCostMilestone: (tag: '1k' | '5k' | '6k' | '12k' | 'cvt') => void;
  costSummary: {
    selectedItems: typeof MAINTENANCE_COSTS_LIST;
    minTotal: number;
    maxTotal: number;
  };
  copySelectedCostsToRecord: () => void;
}

function formatPriceRange(min: number, max: number): string {
  if (min === max) {
    return `RM ${min.toFixed(2)}`;
  }
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2));
  return `RM ${fmt(min)} – RM ${fmt(max)}`;
}

export function KosModule({
  selectedCostIds,
  toggleCostItem,
  selectCostMilestone,
  costSummary,
  copySelectedCostsToRecord,
}: KosModuleProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CostCategory>('all');

  return (
  <div id="tab-kos" className="tab-content space-y-5">
    {/* KAD 1: HEADER & PETUA PENTING PENJIMATAN KOS */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-3 mb-4 gap-2">
        <h2 className="text-base font-bold text-amber-700 flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          <span>Kalkulator & Panduan Kos Selenggara SYM Husky 150</span>
        </h2>
        <span className="text-xs bg-amber-100/90 text-amber-800 border border-amber-300/90 px-2.5 py-1 rounded-lg font-semibold w-fit">
          Kos Rutin + Penjimatan DIY (RM 490 – RM 730+)
        </span>
      </div>

      <p className="text-xs text-[#3D375E] leading-relaxed mb-3">
        Menggabungkan anggaran kos alat ganti rutin kilang dan panduan pemasangan
        sendiri (DIY) bagi menjimatkan kos upah bengkel antara{' '}
        <strong>RM30 hingga RM200+</strong> secara selamat tanpa membatalkan waranti.
      </p>

      {/* 3 Tip Penting Jimat Kos & Selamat */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85 space-y-1">
          <span className="font-bold text-sky-700 flex items-center gap-1.5">
            <Plug className="w-3.5 h-3.5" />
            <span>1. Gunakan Soket PnP</span>
          </span>
          <p className="text-[#57507A] text-[11px] leading-relaxed">
            Beli soket penyesuai (splitter harness) RM10–RM15 di Shopee. Elakkan
            memotong pendawaian asal bagi menjamin sistem elektrik dan waranti ECU kekal
            sah.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85 space-y-1">
          <span className="font-bold text-indigo-700 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>2. Threadlocker Blue (Loctite)</span>
          </span>
          <p className="text-[#57507A] text-[11px] leading-relaxed">
            Enjin 150cc mempunyai gegaran berterusan pada RPM tinggi. Titiskan gam skru
            biru (RM5) pada ulir bolt crash bar, rak, dan tongkat sisi agar tidak
            tercabut di jalan.
          </p>
        </div>
        <div className="bg-[#F6F2FF] p-3 rounded-xl border border-violet-200/85 space-y-1">
          <span className="font-bold text-emerald-700 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            <span>3. Set Alatan Asas 1/4&quot;</span>
          </span>
          <p className="text-[#57507A] text-[11px] leading-relaxed">
            Miliki set sepana soket kecil 1/4 inci serta pemutar skru (+/-) bernilai
            ~RM30. Pelaburan sekali ini boleh diguna pakai berulang kali untuk semua
            tugasan DIY.
          </p>
        </div>
      </div>
    </div>

    {/* KAD 2: JADUAL KOS ALAT GANTI & SERVIS BERKALA (RUTIN) */}
    {(() => {
      const milestoneButtons: {
        tag: '1k' | '5k' | '6k' | '12k' | 'cvt';
        label: string;
      }[] = [
        { tag: '1k', label: '1,000 KM' },
        { tag: '5k', label: '5,000 KM' },
        { tag: '6k', label: '6,000 KM' },
        { tag: '12k', label: '12,000 KM' },
        { tag: 'cvt', label: 'Servis CVT MForce (6 Item)' },
      ];

      const categorySections: {
        id: CostCategory;
        shortLabel: string;
        title: string;
        accentClass: string;
      }[] = [
        {
          id: 'rutin',
          shortLabel: 'Selenggara Rutin',
          title: 'Alat Ganti & Selenggara Rutin (Anggaran Pasaran)',
          accentClass: 'bg-[#F6F2FF]/80 text-[#57507A]',
        },
        {
          id: 'sparepart',
          shortLabel: '1. Alat Ganti',
          title: '1. Alat Ganti (Spare Parts)',
          accentClass: 'bg-amber-50/90 text-amber-900',
        },
        {
          id: 'minyak',
          shortLabel: '2. Minyak Enjin & Gear',
          title: '2. Minyak Enjin & Minyak Gear',
          accentClass: 'bg-emerald-50/90 text-emerald-900',
        },
        {
          id: 'tayar',
          shortLabel: '3. Tayar',
          title: '3. Tayar (Set Depan & Belakang)',
          accentClass: 'bg-sky-50/90 text-sky-900',
        },
        {
          id: 'servis',
          shortLabel: '4. Servis & Upah',
          title: '4. Servis & Upah Perkhidmatan',
          accentClass: 'bg-violet-50/90 text-violet-900',
        },
      ];

      const selectedSet = new Set(selectedCostIds);
      const activeTag =
        milestoneButtons.find(({ tag }) => {
          const matching = MAINTENANCE_COSTS_LIST.filter((c) =>
            c.milestoneTags.includes(tag)
          ).map((c) => c.id);
          return (
            matching.length > 0 &&
            matching.length === selectedSet.size &&
            matching.every((id) => selectedSet.has(id))
          );
        })?.tag || null;

      const tagLabelMap: Record<'1k' | '5k' | '6k' | '12k' | 'cvt', string> = {
        '1k': '1K',
        '5k': '5K',
        '6k': '6K',
        '12k': '12K',
        cvt: 'CVT MForce',
      };

      const renderCostRow = (cost: (typeof MAINTENANCE_COSTS_LIST)[number]) => {
        const isChecked = selectedCostIds.includes(cost.id);
        return (
          <tr
            key={cost.id}
            onClick={() => toggleCostItem(cost.id)}
            className={`cursor-pointer transition-colors ${
              isChecked ? 'bg-amber-100/75' : 'hover:bg-[#F9F7FF]'
            }`}
          >
            <td className="p-2.5 border-r border-violet-200/85 text-center">
              {isChecked ? (
                <CheckSquare className="w-4 h-4 text-amber-700 mx-auto" />
              ) : (
                <Square className="w-4 h-4 text-[#7C75A1] mx-auto" />
              )}
            </td>
            <td className="p-2.5 font-semibold text-[#1E1B3A] border-r border-violet-200/85">
              <div>{cost.item}</div>
              {cost.milestoneTags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {cost.milestoneTags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${
                        tag === 'cvt'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-violet-50 text-violet-800 border-violet-200'
                      }`}
                    >
                      {tagLabelMap[tag]}
                    </span>
                  ))}
                </div>
              )}
            </td>
            <td className="p-2.5 border-r border-violet-200/85">{cost.frequency}</td>
            <td className="p-2.5 font-mono text-emerald-700 font-bold border-r border-violet-200/85 whitespace-nowrap">
              {formatPriceRange(cost.minPrice, cost.maxPrice)}
              {cost.priceUnitLabel || ''}
            </td>
            <td className="p-2.5 text-[#57507A]">{cost.spec}</td>
          </tr>
        );
      };

      const visibleSections =
        activeCategory === 'all'
          ? categorySections
          : categorySections.filter((sec) => sec.id === activeCategory);

      return (
        <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
          <div className="flex flex-col gap-2.5 border-b border-violet-200/85 pb-3">
            <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-700" />
              <span>Anggaran Kos Alat Ganti & Selenggara Rutin (Pasaran Malaysia)</span>
            </h3>

            {/* 5 Butang Pilihan Sela Masa & Pakej CVT MForce */}
            <div className="flex flex-wrap gap-1.5">
              {milestoneButtons.map(({ tag, label }) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory('all');
                      selectCostMilestone(tag);
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'border-amber-500 bg-amber-300 text-[#1E1B3A] font-bold shadow-xs'
                        : 'border-violet-200/85 bg-[#F6F2FF] hover:border-amber-400 text-[#262247] font-medium'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Penapis Kategori Barang & Servis */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-2.5 py-1 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'border-violet-500 bg-violet-100 text-violet-950 font-bold'
                    : 'border-violet-200/85 bg-white hover:bg-[#F6F2FF] text-[#57507A]'
                }`}
              >
                Semua ({MAINTENANCE_COSTS_LIST.length})
              </button>
              {categorySections.map((sec) => {
                const count = MAINTENANCE_COSTS_LIST.filter(
                  (c) => c.category === sec.id
                ).length;
                const isActiveCat = activeCategory === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveCategory(sec.id)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                      isActiveCat
                        ? 'border-violet-500 bg-violet-100 text-violet-950 font-bold'
                        : 'border-violet-200/85 bg-white hover:bg-[#F6F2FF] text-[#57507A]'
                    }`}
                  >
                    {sec.shortLabel} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto border border-violet-200/85 rounded-xl">
            <table className="w-full text-xs text-left border-collapse min-w-[660px] tabular-nums">
              <thead className="bg-[#F6F2FF] text-[#57507A] uppercase text-[10px] border-b border-violet-200/85">
                <tr>
                  <th className="p-2.5 border-r border-violet-200/85 w-10 text-center">
                    Kira
                  </th>
                  <th className="p-2.5 border-r border-violet-200/85">Komponen / Servis</th>
                  <th className="p-2.5 border-r border-violet-200/85 w-48">
                    Kekerapan Cadangan
                  </th>
                  <th className="p-2.5 border-r border-violet-200/85 w-40">
                    Anggaran Kos Barang
                  </th>
                  <th className="p-2.5">Catatan Spesifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-200/70 text-[#3D375E]">
                {visibleSections.map((section) => {
                  const items = MAINTENANCE_COSTS_LIST.filter(
                    (c) => c.category === section.id
                  );
                  return (
                    <React.Fragment key={section.id}>
                      <tr className={section.accentClass}>
                        <td
                          colSpan={5}
                          className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide"
                        >
                          {section.title}
                        </td>
                      </tr>
                      {items.map(renderCostRow)}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="font-mono font-bold text-sm text-[#1E1B3A] tabular-nums">
              Jumlah Anggaran Pilihan ({costSummary.selectedItems.length} item):{' '}
              <span className="text-emerald-700">
                {formatPriceRange(costSummary.minTotal, costSummary.maxTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={copySelectedCostsToRecord}
              disabled={costSummary.selectedItems.length === 0}
              className="px-3.5 py-2 rounded-lg bg-amber-300 hover:bg-amber-400 disabled:opacity-40 text-[#1E1B3A] font-semibold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Masukkan Ke Jadual Selenggara</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    })()}

    {/* KAD 3: PANDUAN LANGKAH DEMI LANGKAH DIY MENGIKUT TAHAP KESUKARAN */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-4">
      <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2 border-b border-violet-200/85 pb-2">
        <Wrench className="w-4 h-4 text-sky-700" />
        <span>Panduan Langkah Demi Langkah Pasang Sendiri (DIY)</span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Tahap 1: Kosmetik & Aksesori Pantas (Mudah) */}
        <div className="bg-[#F6F2FF] p-4 rounded-xl border border-violet-200/85 space-y-3">
          <div className="flex items-center justify-between border-b border-violet-200/80 pb-2">
            <span className="font-bold text-sky-700">
              Tahap 1: Kosmetik & Aksesori Pantas
            </span>
            <span className="text-[10px] bg-sky-100/90 text-sky-800 border border-sky-300/90 px-2 py-0.5 rounded">
              Mudah
            </span>
          </div>

          {/* Tinted Film Meter */}
          <div className="space-y-1">
            <p className="font-bold text-[#262247]">
              A. Tinted Film Meter Panel (Jimat RM15–RM30)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Semburan air + syampu bayi, kad pengikis
              (squeegee/kad ATM), kain mikrofiber.
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>Bersihkan skrin meter daripada debu dan minyak cap jari.</li>
              <li>
                Sembur campuran air syampu pada skrin dan bahagian gam filem tinted
                (kaedah <em>wet installation</em>).
              </li>
              <li>
                Ratakan filem mengikut lengkung skrin, tolak gelembung air keluar dari
                tengah ke sisi guna kad berbalut kain.
              </li>
              <li>Lap kering dan biarkan kering di tempat teduh.</li>
            </ol>
          </div>

          {/* Tapak Tongkat Sisi & Karpet */}
          <div className="space-y-1 pt-2 border-t border-violet-200/70">
            <p className="font-bold text-[#262247]">
              B. Tapak Tongkat Sisi & Karpet (Jimat RM10–RM20)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Kunci Allen 3mm/4mm, Loctite biru.
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>Bersihkan tapak tongkat asal dari lumpur/gris.</li>
              <li>
                Apitkan tapak pelebar atas dan bawah, letak sedikit cecair Loctite pada
                ulir skru.
              </li>
              <li>Ikat skru secara bersilang dan seimbang agar tidak senget.</li>
            </ol>
          </div>
        </div>

        {/* Tahap 2: Servis Asas Enjin (Sederhana Rendah) */}
        <div className="bg-[#F6F2FF] p-4 rounded-xl border border-violet-200/85 space-y-3">
          <div className="flex items-center justify-between border-b border-violet-200/80 pb-2">
            <span className="font-bold text-emerald-700">
              Tahap 2: Penjagaan Asas Enjin
            </span>
            <span className="text-[10px] bg-emerald-100/90 text-emerald-800 border border-emerald-300/90 px-2 py-0.5 rounded">
              Sederhana Rendah
            </span>
          </div>

          {/* Penapis Udara */}
          <div className="space-y-1">
            <p className="font-bold text-[#262247]">
              A. Penapis Udara & Penutup Lutsinar (Jimat RM15–RM25)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Pemutar skru Philips (+).
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>Buka 6 hingga 7 skru penutup kotak angin di sebelah kiri belakang.</li>
              <li>
                Keluarkan elemen lama, lap habuk dalam perumah guna kain lembap (jangan
                tiup ke arah intake).
              </li>
              <li>
                Pasang penapis baharu pada alur gasket getah kedap. Ikat semula skru
                bersilang secara berhemah.
              </li>
            </ol>
          </div>

          {/* Tukar Bateri */}
          <div className="space-y-1 pt-2 border-t border-violet-200/70">
            <p className="font-bold text-[#262247]">
              B. Penukaran Bateri YTZ10S / GTZ10 (Jimat RM15–RM30)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Pemutar skru Philips (+).
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>Matikan suis motosikal sepenuhnya. Buka penutup ruang bateri.</li>
              <li>
                <span className="text-rose-700 font-bold">Wajib:</span> Buka terminal{' '}
                <strong>Negatif (- / Hitam)</strong> dahulu elak litar pintas.
              </li>
              <li>
                Buka terminal <strong>Positif (+ / Merah)</strong> dan angkat bateri
                keluar.
              </li>
              <li>
                Pasang bateri baharu dengan urutan terbalik: Ikat{' '}
                <strong>Positif (+) dahulu</strong>, kemudian Negatif (-).
              </li>
            </ol>
          </div>
        </div>

        {/* Tahap 3: Rangka Perlindungan & Utiliti (Sederhana) */}
        <div className="bg-[#F6F2FF] p-4 rounded-xl border border-violet-200/85 space-y-3">
          <div className="flex items-center justify-between border-b border-violet-200/80 pb-2">
            <span className="font-bold text-amber-700">
              Tahap 3: Kerangka & Utiliti
            </span>
            <span className="text-[10px] bg-amber-100/90 text-amber-800 border border-amber-300/90 px-2 py-0.5 rounded">
              Sederhana
            </span>
          </div>

          {/* Monorack & Top Box */}
          <div className="space-y-1">
            <p className="font-bold text-[#262247]">
              A. Monorack & Top Box Aluminium 45L (Jimat RM30–RM50)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Sepana T / soket 10/12/14mm, kunci Allen.
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>
                Buka pemegang pembonceng (grab bar) belakang dengan menanggalkan 4 bolt
                utama.
              </li>
              <li>
                Pasang pendakap monorack bersama spacer sedia ada secara longgar (finger
                tight).
              </li>
              <li>
                Selaraskan kedudukan rak agar simetri di tengah casis, kemudian ketatkan
                bolt secara sekata.
              </li>
              <li>
                Ikat tapak plat (base plate) dan kunci kotak aluminium 45L ke atasnya.
              </li>
            </ol>
          </div>

          {/* Full Crash Bar */}
          <div className="space-y-1 pt-2 border-t border-violet-200/70">
            <p className="font-bold text-[#262247]">
              B. Full Crash Bar Frame (Jimat RM40–RM80)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Set soket sepana, lapik kadbod lantai.
            </p>
            <ol className="list-decimal list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed">
              <li>
                Longgarkan titik pelekap kerangka hadapan dan bawah lantai motor
                berperingkat.
              </li>
              <li>
                Pasang bar kiri dan kanan secara longgar agar lubang skru mudah
                dijajarkan.
              </li>
              <li>
                Sambung palang tengah, pastikan tidak bergeser dengan coverset, kemudian
                ketatkan semua bolt.
              </li>
            </ol>
          </div>
        </div>

        {/* Tahap 4: Sistem Pendawaian & Lampu (Sederhana Tinggi) */}
        <div className="bg-[#F6F2FF] p-4 rounded-xl border border-violet-200/85 space-y-3">
          <div className="flex items-center justify-between border-b border-violet-200/80 pb-2">
            <span className="font-bold text-fuchsia-700">
              Tahap 4: Pendawaian & Lampu
            </span>
            <span className="text-[10px] bg-fuchsia-100/90 text-fuchsia-800 border border-fuchsia-300/90 px-2 py-0.5 rounded">
              Sederhana Tinggi
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="font-bold text-[#262247]">
              Spotlight Motowolf & Pengecas Telefon (Jimat RM45–RM105)
            </p>
            <p className="text-[#57507A] text-[11px]">
              <strong>Alatan:</strong> Pemotong wayar, heat shrink tube, suis, inline
              fuse 10A/15A, geganti 4-pin (relay).
            </p>
            <p className="text-[#3D375E] text-[11px] leading-relaxed">
              <strong>Langkah Pendawaian Geganti (4-Pin Relay):</strong>
            </p>
            <ul className="list-disc list-inside text-[#3D375E] text-[11px] space-y-0.5 leading-relaxed font-mono">
              <li>Pin 30: Ke Positif Bateri (Wajib letak inline fuse 10A/15A).</li>
              <li>Pin 85: Ke Pembumian (Ground casis / terminal negatif).</li>
              <li>
                Pin 86: Ke Suis Lampu (ambil punca kuasa ACC daripada soket PnP).
              </li>
              <li>Pin 87: Punca kuasa keluar terus ke lampu spotlight Motowolf.</li>
            </ul>
            <p className="text-[#57507A] text-[11px] mt-1">
              Gunakan cable tie untuk menyusur kabel kemas di sepanjang kerangka agar
              tidak mengganggu sudut pusingan handle bar.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* KAD 4: JADUAL PERBANDINGAN KOS: BENGKEL VS PASANG SENDIRI (DIY) */}
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 shadow-sm shadow-violet-200/50 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet-200/85 pb-2 gap-1.5">
        <h3 className="text-sm font-bold text-[#1E1B3A] flex items-center gap-2">
          <Scale className="w-4 h-4 text-emerald-700" />
          <span>Jadual Rumusan Penjimatan: Upah Bengkel vs Buat Sendiri (DIY)</span>
        </h3>
        <span className="text-[11px] bg-emerald-100/90 text-emerald-800 border border-emerald-300/80 px-2.5 py-0.5 rounded-lg font-semibold w-fit">
          Anggaran Perbezaan Upah Bengkel vs DIY
        </span>
      </div>

      <p className="text-xs text-[#57507A] leading-relaxed">
        Perbandingan anggaran perbezaan antara kos upah bengkel semasa dengan kos bahan
        tambahan sekiranya dibuat sendiri (DIY), diasingkan antara tugasan yang sesuai
        untuk DIY dan kerja berat yang disyorkan di bengkel.
      </p>

      <div className="overflow-x-auto border border-violet-200/85 rounded-xl">
        <table className="w-full text-xs text-left border-collapse min-w-[660px] tabular-nums">
          <thead className="bg-[#F6F2FF] text-[#57507A] uppercase text-[10px] border-b border-violet-200/85">
            <tr>
              <th className="p-2.5 border-r border-violet-200/85">
                Kategori Servis / Pemasangan
              </th>
              <th className="p-2.5 border-r border-violet-200/85 w-44 text-center">
                Upah Bengkel
              </th>
              <th className="p-2.5 border-r border-violet-200/85 w-44 text-center">
                Kos Bahan Tambahan DIY
              </th>
              <th className="p-2.5 text-center w-48">
                Perbezaan / Penjimatan Bersih
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-200/70 text-[#3D375E]">
            <tr className="bg-emerald-50/75">
              <td
                colSpan={4}
                className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-900"
              >
                Bahagian A: Tugasan Boleh Buat Sendiri (DIY Mudah & Sederhana)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Pelekat & Kosmetik (Tinted, Tapak Tongkat, Sarung Kunci)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 25.00 – RM 50.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00 (Sabun & kad)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 25.00 – RM 50.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Servis Asas (Bateri YTZ10S, Penapis Udara & Cover)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 30.00 – RM 55.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 30.00 – RM 55.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Kerangka & Rak (Crash Bar, Monorack, Top Box 45L)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 70.00 – RM 130.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 5.00 (Loctite biru)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 65.00 – RM 125.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Pemasangan Aksesori & Elektrikal (Termasuk Wiring / Relay)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 30.00 – RM 100.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 15.00 (Relay, Fius, Soket PnP)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 15.00 – RM 85.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Tukar Enjin Oil & Gear Oil (Upah Tukar Minyak Sahaja)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 20.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00 (Guna sepana asas)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 20.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Servis Radiator & Tukar Coolant
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 20.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00 (Tidak termasuk coolant)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 20.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Tukar Brake Pad & Servis (Depan & Belakang Berasingan)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 40.00 / tayar (RM 80.00 set)
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 5.00 (Brake cleaner)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 35.00 – RM 75.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Service CVT / CVT Grease / Tukar Bahagian CVT (&lt;200cc)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 50.00 – RM 70.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 15.00 (CVT grease & berus)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 35.00 – RM 55.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Servis Throttle Body
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 60.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 15.00 (TB Cleaner)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 45.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Pemasangan Absorber Belakang
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 50.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 50.00
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Buka & Pasang Cover Set (Salin Full Body)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 150.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00 (Pemutar skru)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 150.00
              </td>
            </tr>
            <tr className="bg-[#F6F2FF] font-bold text-[#1E1B3A]">
              <td className="p-3 border-r border-violet-200/85 uppercase text-amber-700">
                JUMLAH PENJIMATAN DIY (BAHAGIAN A)
              </td>
              <td className="p-3 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 545.00 – RM 785.00
              </td>
              <td className="p-3 text-center font-mono text-[#3D375E] border-r border-violet-200/85">
                ~RM 55.00
              </td>
              <td className="p-3 text-center font-mono text-emerald-700 text-sm">
                RM 490.00 – RM 730.00
              </td>
            </tr>

            {/* Bahagian B: Kerja Khusus / Berat Disyorkan Bengkel */}
            <tr className="bg-amber-50/90">
              <td
                colSpan={4}
                className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900"
              >
                Bahagian B: Kerja Berat & Khusus (Disyorkan Servis Bengkel — Rujukan Upah)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Tukar Masterpump / Caliper & Bleeding (Depan / Belakang Berasingan)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 40.00 / unit
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 15.00 (Minyak brek DOT4)
              </td>
              <td className="p-2.5 text-center text-[11px] text-amber-800 font-semibold">
                Bengkel disyorkan (Keselamatan ABS & bleeding)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Servis Fork (Tidak Termasuk Penukaran Oil Seal)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 90.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                ~RM 25.00 (Minyak fork)
              </td>
              <td className="p-2.5 text-center text-[11px] text-amber-800 font-semibold">
                Perlu alat khas (Jimat ~RM 65 jika mahir)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Tukar Bearing Rim Depan
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 60.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                Perlu bearing puller
              </td>
              <td className="p-2.5 text-center text-[11px] text-amber-800 font-semibold">
                Disyorkan Bengkel (Elak rumah bearing rosak)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Penukaran Bearing Pully Belakang (1 Set)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 100.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                Perlu hydraulic press
              </td>
              <td className="p-2.5 text-center text-[11px] text-amber-800 font-semibold">
                Wajib Bengkel (Tekanan tinggi pulley)
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Tukar Bearing Gear Box / Set Gigi Gear
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 300.00 – RM 450.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                Overhaul penuh gear box
              </td>
              <td className="p-2.5 text-center text-[11px] text-amber-800 font-semibold">
                Wajib Bengkel Pakar
              </td>
            </tr>
            <tr className="hover:bg-[#F9F7FF]">
              <td className="p-2.5 font-semibold text-[#262247] border-r border-violet-200/85">
                Charge ke Rumah / Lokasi Customer (Servis Bergerak)
              </td>
              <td className="p-2.5 text-center font-mono text-rose-700 border-r border-violet-200/85">
                RM 20.00 – RM 60.00
              </td>
              <td className="p-2.5 text-center font-mono text-[#57507A] border-r border-violet-200/85">
                RM 0.00 (Hantar sendiri)
              </td>
              <td className="p-2.5 text-center font-mono text-emerald-700 font-bold">
                Jimat RM 20.00 – RM 60.00
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  );
}
