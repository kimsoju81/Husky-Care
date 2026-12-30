import React, { useState, useRef, useEffect } from 'react';
import { Home, LayoutGrid, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MODULES_CONFIG, ModuleConfig, TabId } from './moduleConfig';

interface ModuleLayoutProps {
  activeModule: ModuleConfig;
  onGoHome: () => void;
  onSelectModule: (tabId: TabId) => void;
  children: React.ReactNode;
}

export function ModuleLayout({
  activeModule,
  onGoHome,
  onSelectModule,
  children,
}: ModuleLayoutProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);

  const currentIndex = MODULES_CONFIG.findIndex((m) => m.id === activeModule.id);
  const prevModule =
    currentIndex > 0 ? MODULES_CONFIG[currentIndex - 1] : MODULES_CONFIG[MODULES_CONFIG.length - 1];
  const nextModule =
    currentIndex < MODULES_CONFIG.length - 1 ? MODULES_CONFIG[currentIndex + 1] : MODULES_CONFIG[0];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    if (switcherOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [switcherOpen]);

  const ActiveIcon = activeModule.icon;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Bar Navigasi Atas Aplikasi (Sticky Compact Top App Bar) */}
      <header className="no-print sticky top-0 z-40 h-14 bg-[#FAF7FF]/90 backdrop-blur-md border-b border-violet-200/80 shadow-[0_2px_14px_rgba(109,40,217,0.06)]">
        <div className="max-w-5xl h-full mx-auto px-4 flex items-center justify-between gap-3">
          {/* Zon Kiri: Butang Home */}
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Kembali ke Home"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-violet-100/80 text-[#1E1B3A] border border-violet-200/90 font-semibold text-xs sm:text-sm shadow-xs transition cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
          >
            <Home className="w-4 h-4 text-violet-700" />
            <span>Home</span>
          </button>

          {/* Zon Tengah: Nama Modul Aktif */}
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-8 h-8 rounded-xl ${activeModule.iconBg} ${activeModule.iconColor} flex items-center justify-center shrink-0`}
            >
              <ActiveIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-sm sm:text-base text-[#1E1B3A] truncate leading-tight">
                {activeModule.label}
              </h1>
            </div>
          </div>

          {/* Zon Kanan: Pemilih Pantas 8 Modul */}
          <div className="relative shrink-0" ref={switcherRef}>
            <button
              type="button"
              onClick={() => setSwitcherOpen((prev) => !prev)}
              aria-expanded={switcherOpen}
              aria-label="Tukar modul lain"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl bg-white hover:bg-violet-100/80 text-[#1E1B3A] border border-violet-200/90 font-semibold text-xs sm:text-sm shadow-xs transition cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
            >
              {switcherOpen ? (
                <X className="w-4 h-4 text-violet-700" />
              ) : (
                <LayoutGrid className="w-4 h-4 text-violet-700" />
              )}
              <span className="hidden sm:inline">Modul</span>
            </button>

            {switcherOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white/98 backdrop-blur-md border border-violet-200/90 rounded-2xl shadow-xl shadow-violet-900/10 p-2.5 z-50">
                <div className="flex items-center justify-between px-2 pb-2 mb-1.5 border-b border-violet-100">
                  <span className="text-xs font-bold text-[#4C476B]">Pilih Modul (8 Modul)</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSwitcherOpen(false);
                      onGoHome();
                    }}
                    className="text-xs font-semibold text-violet-700 hover:text-violet-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Home</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-1 max-h-80 overflow-y-auto">
                  {MODULES_CONFIG.map((mod) => {
                    const ModIcon = mod.icon;
                    const isCurrent = mod.id === activeModule.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => {
                          setSwitcherOpen(false);
                          onSelectModule(mod.id);
                        }}
                        className={`flex items-center gap-2.5 w-full text-left px-2.5 py-2 rounded-xl transition cursor-pointer ${
                          isCurrent
                            ? `${mod.cardBg} border ${mod.cardBorder} text-[#1E1B3A] font-bold`
                            : 'hover:bg-violet-50/80 text-[#3F3A5E] font-medium'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg ${mod.iconBg} ${mod.iconColor} flex items-center justify-center shrink-0`}
                        >
                          <ModIcon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs truncate flex-1">{mod.label}</span>
                        <span className="text-[11px] font-mono text-[#6E6891]">{mod.number}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Kandungan Modul Penuh */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-5 pb-10 space-y-6 print:p-0 print:max-w-none print:space-y-0">
        {children}

        {/* Navigasi Bawah Modul (Kembali ke Home / Modul Sebelum & Seterusnya) */}
        <nav
          aria-label="Navigasi Modul"
          className="no-print pt-4 border-t border-violet-200/70 flex flex-wrap items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={() => onSelectModule(prevModule.id)}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-violet-50 border border-violet-200/90 text-xs sm:text-sm font-semibold text-[#3F3A5E] transition cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4 text-violet-700" />
            <span>{prevModule.label}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            <span>Kembali ke Home</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectModule(nextModule.id)}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-white hover:bg-violet-50 border border-violet-200/90 text-xs sm:text-sm font-semibold text-[#3F3A5E] transition cursor-pointer whitespace-nowrap"
          >
            <span>{nextModule.label}</span>
            <ChevronRight className="w-4 h-4 text-violet-700" />
          </button>
        </nav>
      </main>
    </div>
  );
}
