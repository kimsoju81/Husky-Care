import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SPLASH_DURATION_MS = 1450;
const FADE_OUT_MS = 320;

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const dismiss = () => {
    setExiting((alreadyExiting) => {
      if (alreadyExiting) return true;
      setTimeout(onFinish, prefersReducedMotion ? 120 : FADE_OUT_MS);
      return true;
    });
  };

  useEffect(() => {
    const duration = prefersReducedMotion ? 600 : SPLASH_DURATION_MS;
    const timer = window.setTimeout(() => {
      setExiting(true);
    }, duration);

    const finishTimer = window.setTimeout(
      () => {
        onFinish();
      },
      duration + (prefersReducedMotion ? 120 : FADE_OUT_MS)
    );

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish, prefersReducedMotion]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Skrin Permulaan SYM Husky Care App"
      onClick={dismiss}
      className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-[radial-gradient(circle_at_center,_#18213B_0%,_#0B0F1C_62%,_#060911_100%)] text-white select-none cursor-pointer transition-opacity ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        transitionDuration: `${prefersReducedMotion ? 120 : FADE_OUT_MS}ms`,
      }}
    >
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        {/* Logo Emblem Utama */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center"
        >
          {!imgError ? (
            <img
              src="/pwa-512x512.png"
              alt="SYM Husky Malaysia"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain drop-shadow-[0_18px_40px_rgba(14,165,233,0.28)] pointer-events-none"
            />
          ) : (
            <div className="w-full h-full rounded-full border-2 border-sky-400/60 bg-slate-900 flex flex-col items-center justify-center p-4">
              <span className="font-display text-2xl font-extrabold tracking-wide text-white">
                SYM HUSKY
              </span>
              <span className="text-xs font-medium text-sky-300 mt-1">Malaysia</span>
            </div>
          )}
        </motion.div>

        {/* Tajuk & Subtajuk */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.1 : 0.4,
            delay: prefersReducedMotion ? 0 : 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-6 space-y-1.5"
        >
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            SYM Husky Care App
          </h1>
          <p className="text-sm text-slate-300 font-medium">
            Panduan &amp; Penjagaan Pemilik SYM Husky 150
          </p>
        </motion.div>

        {/* Bar Kemajuan Ringkas (Compositor-only scaleX) */}
        <div className="mt-7 w-44 h-1 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : SPLASH_DURATION_MS / 1000,
              ease: 'easeOut',
            }}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-rose-500"
          />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
          className="mt-6 min-h-[44px] px-5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          Ketuk untuk teruskan
        </button>
      </div>
    </div>
  );
}
