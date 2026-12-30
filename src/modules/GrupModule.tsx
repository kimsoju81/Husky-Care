import React from 'react';
import {
  Users,
  Globe,
  Check,
  Copy,
  CheckSquare,
  Square,
} from 'lucide-react';
import { COMMUNITY_REGIONS, PRE_RIDE_CHECKLIST, OwnerProfile } from '../data/huskyData';

export interface GrupModuleProps {
  ownerProfile: OwnerProfile;
  checkedRideItems: Record<string, boolean>;
  toggleRideCheck: (id: string) => void;
  copiedInvite: boolean;
  setCopiedInvite: (val: boolean) => void;
  triggerToast: (msg: string) => void;
}

export function GrupModule({
  ownerProfile,
  checkedRideItems,
  toggleRideCheck,
  copiedInvite,
  setCopiedInvite,
  triggerToast,
}: GrupModuleProps) {
  return (
  <div id="tab-grup" className="tab-content space-y-4">
    <div className="bg-white border border-violet-200/85 rounded-2xl p-5 text-center space-y-4">
      <div className="space-y-2">
        <h2 className="text-base font-bold text-teal-700 flex items-center justify-center gap-2">
          <Users className="w-5 h-5" />
          <span>Komuniti SYM Husky Malaysia</span>
        </h2>
        <p className="text-xs text-[#3D375E]">
          Sertai komuniti pemilik untuk perkongsian teknik, konvoi, dan sesi santai.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href="https://www.facebook.com/search/top/?q=SYM%20Husky%20150%20Malaysia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            <span>Facebook Group</span>
          </a>
          <a
            href="https://t.me/s/symhuskymalaysia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            <span>Telegram Rasmi</span>
          </a>
          <button
            type="button"
            onClick={() => {
              const shareText = `Salam Geng SYM Husky Malaysia! Saya pemilik ${ownerProfile.modelCode}.`;
              navigator.clipboard?.writeText(shareText);
              setCopiedInvite(true);
              triggerToast('Salam perkenalan WhatsApp telah disalin!');
              setTimeout(() => setCopiedInvite(false), 2500);
            }}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer"
          >
            {copiedInvite ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>WhatsApp Chat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Senarai Semak Konvoi & Zon Komuniti */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left pt-2 text-xs">
        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-2">
          <h3 className="font-bold text-[#262247]">Zon Komuniti & Lokasi TTS</h3>
          <div className="divide-y divide-violet-200/70">
            {COMMUNITY_REGIONS.map((z) => (
              <div
                key={z.region}
                className="py-2 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-[#262247]">{z.region}</div>
                  <div className="text-[11px] text-[#57507A]">{z.meetupSpot}</div>
                </div>
                <span className="font-mono text-teal-700 shrink-0">
                  {z.membersCount}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F6F2FF] border border-violet-200/85 rounded-xl p-3.5 space-y-2">
          <h3 className="font-bold text-[#262247]">
            Senarai Semak Sebelum Konvoi (Pre-Ride)
          </h3>
          <div className="space-y-1.5">
            {PRE_RIDE_CHECKLIST.map((item) => {
              const done = !!checkedRideItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleRideCheck(item.id)}
                  className={`w-full flex items-center gap-2.5 p-2 rounded-lg border text-left transition cursor-pointer ${
                    done
                      ? 'border-teal-400/80 bg-teal-100/80 text-[#262247]'
                      : 'border-violet-200/85 bg-[#FAF7FF] text-[#57507A]'
                  }`}
                >
                  {done ? (
                    <CheckSquare className="w-4 h-4 text-teal-700 shrink-0" />
                  ) : (
                    <Square className="w-4 h-4 text-[#7C75A1] shrink-0" />
                  )}
                  <span className={done ? 'line-through text-[#57507A]' : ''}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
