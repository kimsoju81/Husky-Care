import React, { useState } from 'react';
import { Download, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!canInstall && !isIOS)) return null;

  const handleClick = () => {
    if (isIOS) {
      setShowIOSGuide(true);
    } else {
      void promptInstall();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-violet-100 hover:bg-violet-600 text-violet-900 hover:text-white border border-violet-300 transition-colors cursor-pointer shadow-xs"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Pasang Aplikasi (PWA)</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B3A]/45 backdrop-blur-xs p-4 no-print"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="bg-white border border-violet-200 rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#1E1B3A] text-sm">
                Pasang SYM Husky Care di iPhone / iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Tutup panduan"
                className="text-[#5B557D] hover:text-[#1E1B3A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-3 text-xs text-[#3F3A5E]">
              <li className="flex items-start gap-2.5">
                <Share className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                <span>
                  1. Tekan ikon <strong>Kongsi (Share)</strong> pada bar bawah pelayar Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <PlusSquare className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                <span>
                  2. Tatal ke bawah dan pilih <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-violet-700 font-bold shrink-0">✓</span>
                <span>
                  3. Tekan <strong>Add</strong> di penjuru atas kanan untuk menggunakan aplikasi secara luar talian.
                </span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
