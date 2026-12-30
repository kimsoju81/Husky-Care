import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-amber-100 border border-amber-300 text-amber-950 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-xs font-semibold no-print"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-700 shrink-0" />
      <span>Mod Luar Talian — Rekod disimpan secara tempatan & disegerak bila dalam talian.</span>
    </div>
  );
}
