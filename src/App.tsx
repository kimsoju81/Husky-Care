/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SplashScreen } from './components/SplashScreen';
import { BRAND_LOGO_URL } from './components/RecordPrintPreviewModal';
import { registerBackgroundSync } from './utils/pwa';
import {
  PERIODIC_SCHEDULE_LIST,
  SERVICE_PRESETS,
  FUSE_SPECS,
  METER_INDICATORS,
  OBD_CODES_LIST,
  MAINTENANCE_COSTS_LIST,
  MaintenanceRecordRow,
  OwnerProfile,
} from './data/huskyData';
import { MODULES_CONFIG, TabId } from './modules/moduleConfig';
import { ModuleLayout } from './modules/ModuleLayout';
import { JadualModule } from './modules/JadualModule';
import { BateriModule } from './modules/BateriModule';
import { MeterModule } from './modules/MeterModule';
import { ObdModule, ElmLogEntry } from './modules/ObdModule';
import { AksesoriModule } from './modules/AksesoriModule';
import { MasalahModule } from './modules/MasalahModule';
import { KosModule } from './modules/KosModule';
import { GrupModule } from './modules/GrupModule';

const INITIAL_OWNER_PROFILE: OwnerProfile = {
  modelCode: 'SYM Husky ADV 150',
  vinNumber: '',
  customerName: '',
  telNumber: '',
  plateNumber: '',
  currentOdometer: '4850',
};

function getDefaultMonthYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function createDefaultRows(monthYear: string): MaintenanceRecordRow[] {
  return [
    {
      id: `row-${Date.now()}-1`,
      mileage: '300',
      date: `${monthYear}-05`,
      item: 'Minyak Enjin 10W-30 + Minyak Gear',
      description: 'Servis 300 km pertama, cuci skrin penapis minyak & semak ketegangan nat.',
      signature: 'SYM SC',
    },
    {
      id: `row-${Date.now()}-2`,
      mileage: '1000',
      date: `${monthYear}-18`,
      item: 'Servis Berkala 1,000 KM',
      description: 'Pemeriksaan minyak hitam, minyak gear 85W-140 & semak paras coolant.',
      signature: 'SYM SC',
    },
    {
      id: `row-${Date.now()}-3`,
      mileage: '',
      date: '',
      item: '',
      description: '',
      signature: '',
    },
  ];
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Tiada modul aktif pada permulaan: muka hadapan hanya memaparkan logo & 8 butang modul utama.
  // Apabila butang ditekan, aplikasi membawa terus ke modul penuh dengan butang Home.
  const [activeTab, setActiveTab] = useState<TabId | null>(null);

  // Logo rasmi SYM Husky Malaysia ditetapkan secara lalai tanpa kebolehan ubah
  const [logoLoadError, setLogoLoadError] = useState(false);

  // Tetapan Bulan & Tahun untuk Repair & Maintenance Record Sheet
  const [periodMonthYear, setPeriodMonthYear] = useState<string>(() => {
    try {
      return localStorage.getItem('sym_husky_last_period') || getDefaultMonthYear();
    } catch {
      return getDefaultMonthYear();
    }
  });

  // Butiran Pemilik & Motosikal
  const [ownerProfile, setOwnerProfile] = useState<OwnerProfile>(() => {
    try {
      const saved = localStorage.getItem('sym_husky_owner_profile');
      if (saved) {
        return { ...INITIAL_OWNER_PROFILE, ...JSON.parse(saved) };
      }
    } catch {
      // abaikan ralat storan
    }
    return INITIAL_OWNER_PROFILE;
  });

  // Baris rekod penyelenggaraan mengikut periodMonthYear & mod "Papar Semua"
  const [recordRows, setRecordRows] = useState<MaintenanceRecordRow[]>([]);
  const [showAllRecords, setShowAllRecords] = useState<boolean>(false);
  const [recordsRevision, setRecordsRevision] = useState<number>(0);
  const [saveStatus, setSaveStatus] = useState<
    'Disimpan secara automatik ✓' | 'Menyimpan...'
  >('Disimpan secara automatik ✓');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Carian & penapis jadual berkala manual
  const [scheduleSearch, setScheduleSearch] = useState('');
  const [scheduleCodeFilter, setScheduleCodeFilter] = useState<'ALL' | 'I' | 'C' | 'R' | 'L'>('ALL');

  // Negeri interaktif Bateri & Fius
  const [selectedFuseId, setSelectedFuseId] = useState<string>('F1');
  const [restingVoltage, setRestingVoltage] = useState<number>(12.6);
  const [chargingVoltage, setChargingVoltage] = useState<number>(14.2);

  // Negeri interaktif Panel Meter
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string>('oil');

  // Carian & penapis Kod OBD + Konsol ELM327 Car Scanner + App Permissions (GPS & Bluetooth)
  const [obdSearch, setObdSearch] = useState('');
  const [obdCategory, setObdCategory] = useState<string>('Semua');
  const [gpsPermission, setGpsPermission] = useState<
    'prompt' | 'granted' | 'denied' | 'unsupported'
  >(() => {
    try {
      return localStorage.getItem('sym_husky_gps_perm') === 'granted' ? 'granted' : 'prompt';
    } catch {
      return 'prompt';
    }
  });
  const [gpsLocationInfo, setGpsLocationInfo] = useState<string>(() => {
    try {
      return localStorage.getItem('sym_husky_gps_coords') || 'Belum diaktifkan';
    } catch {
      return 'Belum diaktifkan';
    }
  });
  const [btPermission, setBtPermission] = useState<
    'prompt' | 'granted' | 'denied' | 'unsupported'
  >(() => {
    try {
      return localStorage.getItem('sym_husky_bt_perm') === 'granted' ? 'granted' : 'prompt';
    } catch {
      return 'prompt';
    }
  });
  const [btDeviceName, setBtDeviceName] = useState<string>(() => {
    try {
      return localStorage.getItem('sym_husky_bt_device') || 'Tiada peranti dipilih';
    } catch {
      return 'Tiada peranti dipilih';
    }
  });
  const [elmLogs, setElmLogs] = useState<ElmLogEntry[]>([]);
  const [elmStatusText, setElmStatusText] = useState<string>('STATUS: STANDBY (SEDIA)');
  const [elmStatusColor, setElmStatusColor] = useState<string>('text-amber-300 font-semibold');
  const [liveRPM, setLiveRPM] = useState<string>('0 RPM');
  const [liveCoolant, setLiveCoolant] = useState<string>('28 °C');
  const [liveBattery, setLiveBattery] = useState<string>('12.6 V');
  const [liveMIL, setLiveMIL] = useState<string>('OFF');
  const [liveMILColor, setLiveMILColor] = useState<string>('text-[#57507A] font-bold text-sm');
  const elmLogWindowRef = useRef<HTMLDivElement | null>(null);

  const appendElmLog = (sender: string, message: string, color = 'text-violet-100') => {
    const time = new Date().toLocaleTimeString();
    setElmLogs((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, time, sender, message, color },
    ]);
    setTimeout(() => {
      if (elmLogWindowRef.current) {
        elmLogWindowRef.current.scrollTop = elmLogWindowRef.current.scrollHeight;
      }
    }, 30);
  };

  // Semak status kebenaran GPS & Bluetooth semasa aplikasi dimuatkan
  useEffect(() => {
    if (typeof navigator !== 'undefined' && 'permissions' in navigator) {
      navigator.permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((res) => {
          if (res.state === 'granted') {
            setGpsPermission('granted');
          } else if (res.state === 'denied') {
            setGpsPermission('denied');
          }
        })
        .catch(() => {
          // abaikan jika pelayar tidak menyokong query geolocation
        });
    }
  }, []);

  const requestGpsPermission = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGpsPermission('unsupported');
      appendElmLog(
        'GPS',
        'Peranti/pelayar ini tidak menyokong Geolocation API.',
        'text-rose-300'
      );
      triggerToast('GPS tidak disokong pada pelayar ini.');
      return;
    }

    appendElmLog(
      'PERMISSION',
      'Meminta kebenaran lokasi GPS (diperlukan untuk imbasan BLE OBD ELM327 & telemetri kelajuan)...',
      'text-sky-300'
    );

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        const coordStr = `${lat}° U, ${lng}° T`;
        setGpsPermission('granted');
        setGpsLocationInfo(coordStr);
        try {
          localStorage.setItem('sym_husky_gps_perm', 'granted');
          localStorage.setItem('sym_husky_gps_coords', coordStr);
        } catch {
          // abaikan
        }
        appendElmLog(
          'GPS',
          `Kebenaran GPS Dibenarkan ✓ Lokasi semasa: ${coordStr}`,
          'text-emerald-300'
        );
        triggerToast(`Kebenaran GPS aktif (${coordStr})`);
      },
      (err) => {
        setGpsPermission('denied');
        appendElmLog(
          'GPS',
          `Akses lokasi GPS ditolak atau gagal (${err.message}). Sila benarkan lokasi pada tetapan pelayar.`,
          'text-rose-300'
        );
        triggerToast('Kebenaran GPS tidak dapat diaktifkan. Semak tetapan lokasi peranti.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const connectBluetoothELM = async () => {
    const nav = navigator as Navigator & {
      bluetooth?: {
        getAvailability?: () => Promise<boolean>;
        requestDevice: (options: {
          acceptAllDevices: boolean;
          optionalServices: (string | number)[];
        }) => Promise<{ name?: string }>;
      };
    };

    if (!nav.bluetooth) {
      setBtPermission('unsupported');
      appendElmLog(
        'SYSTEM',
        'Penyemak imbas tidak menyokong Web Bluetooth API. Gunakan Chrome Android atau perisian Car Scanner ELM OBD2.',
        'text-rose-300'
      );
      triggerToast('Web Bluetooth memerlukan Chrome/Edge atau aplikasi Android Car Scanner.');
      return;
    }

    try {
      appendElmLog(
        'BLUETOOTH',
        'Meminta kebenaran Bluetooth & mencari peranti OBD-II ELM327 berhampiran...',
        'text-indigo-300'
      );
      const device = await nav.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['generic_access', 0xffe0, 0xfff0],
      });

      const chosenName = device.name || 'ELM327 OBD-II Adapter';
      setBtPermission('granted');
      setBtDeviceName(chosenName);
      try {
        localStorage.setItem('sym_husky_bt_perm', 'granted');
        localStorage.setItem('sym_husky_bt_device', chosenName);
      } catch {
        // abaikan
      }

      appendElmLog(
        'BLUETOOTH',
        `Kebenaran Bluetooth Dibenarkan ✓ Tersambung ke ${chosenName}...`,
        'text-sky-300'
      );
      setElmStatusText(`STATUS: TERSAMBUNG KE ${chosenName.toUpperCase()}`);
      setElmStatusColor('text-emerald-300 font-semibold');
      triggerToast(`Bluetooth OBD disambungkan: ${chosenName}`);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      appendElmLog('RALAT', `Sambungan Bluetooth dibatalkan/gagal: ${errMsg}`, 'text-rose-300');
    }
  };

  const activateAllObdPermissions = async () => {
    requestGpsPermission();
    await connectBluetoothELM();
  };

  const runECUScanSimulator = () => {
    setElmStatusText('STATUS: MENGIMBAS ECU...');
    setElmStatusColor('text-amber-300 font-semibold');

    appendElmLog('SEND', 'AT Z (Reset ELM327)');
    setTimeout(() => {
      appendElmLog('ELM327', 'ELM327 v1.5 OBDII to RS232 Interpreter', 'text-emerald-300');
      appendElmLog('SEND', 'AT SP 0 (Set Auto Protocol ISO 15765-4 CAN)');
    }, 500);

    setTimeout(() => {
      appendElmLog('ELM327', 'OK - Connected to ECU SYM Husky 150', 'text-emerald-300');
      appendElmLog('SEND', '01 00 (Check Supported PIDs)');
    }, 1100);

    setTimeout(() => {
      appendElmLog('SEND', '03 (Read Stored Diagnostic Trouble Codes)');
    }, 1700);

    setTimeout(() => {
      appendElmLog(
        'ECU',
        '43 01 01 30 00 00 (DTC Dikesan: P0130 - O2 Sensor Circuit)',
        'text-amber-300'
      );
      setLiveRPM('1650 RPM');
      setLiveCoolant('84 °C');
      setLiveBattery('12.8 V');
      setLiveMIL('AKTIF (P0130)');
      setLiveMILColor('text-rose-700 font-bold text-sm');
      setElmStatusText('STATUS: KOD KEROSAKAN DIKESAN (P0130)');
      setElmStatusColor('text-rose-300 font-semibold');

      // Buka carian terus ke kod ralat yang dikesan
      setObdCategory('Semua');
      setObdSearch('P0130');
    }, 2400);
  };

  const clearECUCodes = () => {
    appendElmLog('SEND', '04 (Clear DTC & Freeze Frame Data)', 'text-rose-300');
    setTimeout(() => {
      appendElmLog('ECU', '44 (OK - DTC & MIL Status Cleared)', 'text-emerald-300');
      setLiveMIL('OFF');
      setLiveMILColor('text-emerald-700 font-bold text-sm');
      setElmStatusText('STATUS: KOD ECU BERJAYA DIPADAM');
      setElmStatusColor('text-emerald-300 font-semibold');
      setObdSearch('');
    }, 800);
  };

  // Penapis Aksesori & Pengira Beban Watt
  const [accessoryCategory, setAccessoryCategory] = useState<string>('all');
  const [accessorySearch, setAccessorySearch] = useState<string>('');
  const [spotlightWatts, setSpotlightWatts] = useState<number>(40);
  const [usbActive, setUsbActive] = useState<boolean>(true);
  const [tpmsActive, setTpmsActive] = useState<boolean>(true);

  // Pilihan Kalkulator Kos
  const [selectedCostIds, setSelectedCostIds] = useState<string[]>(['c-eo', 'c-go']);

  // Senarai semak konvoi Komuniti
  const [checkedRideItems, setCheckedRideItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('sym_husky_preride_checks');
      return saved ? JSON.parse(saved) : { 'chk-1': true, 'chk-2': true };
    } catch {
      return { 'chk-1': true, 'chk-2': true };
    }
  });
  const [copiedInvite, setCopiedInvite] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Navigasi ke modul penuh & sokongan butang Back peranti / pelayar
  const handleSelectModule = (tabId: TabId) => {
    setActiveTab(tabId);
    try {
      const nextUrl = `${window.location.pathname}?tab=${tabId}`;
      window.history.pushState({ tab: tabId }, '', nextUrl);
    } catch {
      // abaikan jika history API disekat
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setActiveTab(null);
    try {
      window.history.pushState({ tab: null }, '', window.location.pathname);
    } catch {
      // abaikan
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sokong kekunci Escape & butang Back pelayar untuk kembali ke Home
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeTab !== null) {
        handleGoHome();
      }
    };
    const handlePopState = (e: PopStateEvent) => {
      const stateTab = (e.state as { tab?: TabId | null } | null)?.tab ?? null;
      if (stateTab && MODULES_CONFIG.some((m) => m.id === stateTab)) {
        setActiveTab(stateTab);
      } else {
        const params = new URLSearchParams(window.location.search);
        const urlTab = params.get('tab') as TabId | null;
        if (urlTab && MODULES_CONFIG.some((m) => m.id === urlTab)) {
          setActiveTab(urlTab);
        } else {
          setActiveTab(null);
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeTab]);

  // Muat rekod penyelenggaraan apabila periodMonthYear berubah
  useEffect(() => {
    try {
      localStorage.setItem('sym_husky_last_period', periodMonthYear);
      const storageKey = `sym_husky_records_${periodMonthYear}`;
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecordRows(parsed);
          return;
        }
        if (parsed && typeof parsed === 'object') {
          if (parsed.meta) {
            setOwnerProfile((prev) => ({
              ...prev,
              modelCode: parsed.meta.modelCode ?? prev.modelCode,
              vinNumber: parsed.meta.vin ?? parsed.meta.vinNumber ?? prev.vinNumber,
              customerName: parsed.meta.customerName ?? prev.customerName,
              telNumber: parsed.meta.tel ?? parsed.meta.telNumber ?? prev.telNumber,
            }));
          }
          if (Array.isArray(parsed.records)) {
            const normalized: MaintenanceRecordRow[] = parsed.records.map(
              (rec: Record<string, string>, idx: number) => ({
                id: rec.id || `row-${periodMonthYear}-${idx}`,
                mileage: rec.mileage || '',
                date: rec.date || '',
                item: rec.item || '',
                description: rec.description ?? rec.desc ?? '',
                signature: rec.signature ?? rec.sign ?? '',
              })
            );
            setRecordRows(normalized);
            return;
          }
        }
      }
      const initial = createDefaultRows(periodMonthYear);
      setRecordRows(initial);
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          meta: {
            modelCode: ownerProfile.modelCode,
            vin: ownerProfile.vinNumber,
            customerName: ownerProfile.customerName,
            tel: ownerProfile.telNumber,
          },
          records: initial,
        })
      );
    } catch {
      setRecordRows(createDefaultRows(periodMonthYear));
    }
  }, [periodMonthYear]);

  // Simpan profil pemilik & rekod secara automatik
  const savePeriodPayload = (nextProfile: OwnerProfile, nextRows: MaintenanceRecordRow[]) => {
    setSaveStatus('Menyimpan...');
    try {
      localStorage.setItem('sym_husky_owner_profile', JSON.stringify(nextProfile));
      localStorage.setItem(
        `sym_husky_records_${periodMonthYear}`,
        JSON.stringify({
          meta: {
            modelCode: nextProfile.modelCode,
            vin: nextProfile.vinNumber,
            customerName: nextProfile.customerName,
            tel: nextProfile.telNumber,
          },
          records: nextRows,
        })
      );
    } catch {
      // abaikan
    }
    setTimeout(() => setSaveStatus('Disimpan secara automatik ✓'), 300);
    // Daftar Background Sync API untuk penyegerakan latar belakang apabila dalam talian
    void registerBackgroundSync('sym-husky-sync-records');
  };

  // Kendalikan PWA URL handlers: shortcuts, tab_strip, note_taking, share_target, protocol_handlers & file_handlers
  useEffect(() => {
    const validTabs: TabId[] = MODULES_CONFIG.map((m) => m.id);
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as TabId | null;
    const actionParam = params.get('action');
    const protocolParam = params.get('protocol');

    if (tabParam && validTabs.includes(tabParam)) {
      setActiveTab(tabParam);
    }

    // Protocol handler: web+symhusky://obd/P0105 atau web+symhusky://bateri
    if (protocolParam) {
      const cleaned = protocolParam.replace(/^web\+symhusky:\/\//i, '').replace(/^\/+/, '');
      const [section, subValue] = cleaned.split('/');
      if (section && validTabs.includes(section as TabId)) {
        setActiveTab(section as TabId);
        if (section === 'obd' && subValue) {
          setObdSearch(decodeURIComponent(subValue));
        }
        triggerToast(`Dibuka melalui protokol web+symhusky://${cleaned}`);
      } else if (cleaned) {
        setActiveTab('obd');
        setObdSearch(decodeURIComponent(cleaned));
      }
    }

    // Note Taking handler (?action=new-note)
    if (actionParam === 'new-note') {
      setActiveTab('jadual');
      const todayStr = new Date().toISOString().slice(0, 10);
      setRecordRows((prev) => {
        const next = [
          ...prev,
          {
            id: `row-note-${Date.now()}`,
            mileage: ownerProfile.currentOdometer || '',
            date: todayStr,
            item: 'Catatan Servis Baharu',
            description: '',
            signature: '',
          },
        ];
        savePeriodPayload(ownerProfile, next);
        return next;
      });
      triggerToast('Baris catatan servis baharu ditambah (Note Taking PWA).');
    }

    // Share Target handler (?action=share&title=...&text=...&url=...)
    if (actionParam === 'share') {
      const sharedTitle = params.get('title') || '';
      const sharedText = params.get('text') || '';
      const sharedUrl = params.get('url') || '';
      const combinedDesc = [sharedText, sharedUrl].filter(Boolean).join(' — ');
      if (sharedTitle || combinedDesc) {
        setActiveTab('jadual');
        const todayStr = new Date().toISOString().slice(0, 10);
        setRecordRows((prev) => {
          const next = [
            ...prev,
            {
              id: `row-share-${Date.now()}`,
              mileage: ownerProfile.currentOdometer || '',
              date: todayStr,
              item: sharedTitle || 'Rekod Dikongsi',
              description: combinedDesc,
              signature: 'Share Target',
            },
          ];
          savePeriodPayload(ownerProfile, next);
          return next;
        });
        triggerToast('Kandungan dikongsi berjaya dimasukkan ke dalam rekod selenggara.');
      }
    }

    // File Handlers API (window.launchQueue) untuk fail .csv atau .json
    const winWithLaunchQueue = window as Window & {
      launchQueue?: {
        setConsumer: (
          consumer: (launchParams: {
            files?: Array<{ getFile: () => Promise<File> }>;
          }) => void
        ) => void;
      };
    };

    if (winWithLaunchQueue.launchQueue) {
      winWithLaunchQueue.launchQueue.setConsumer(async (launchParams) => {
        if (!launchParams.files || launchParams.files.length === 0) return;
        try {
          const file = await launchParams.files[0].getFile();
          const text = await file.text();
          let imported: MaintenanceRecordRow[] = [];

          if (file.name.toLowerCase().endsWith('.json')) {
            const parsed = JSON.parse(text);
            const list = Array.isArray(parsed)
              ? parsed
              : Array.isArray(parsed?.records)
              ? parsed.records
              : [];
            imported = list.map((rec: Record<string, string>, i: number) => ({
              id: `row-import-${Date.now()}-${i}`,
              mileage: String(rec.mileage || ''),
              date: String(rec.date || ''),
              item: String(rec.item || ''),
              description: String(rec.description || rec.desc || ''),
              signature: String(rec.signature || rec.sign || ''),
            }));
          } else if (file.name.toLowerCase().endsWith('.csv')) {
            const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
            lines.slice(1).forEach((line, i) => {
              const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
              if (cols.length >= 3) {
                imported.push({
                  id: `row-csv-${Date.now()}-${i}`,
                  mileage: cols[0] || '',
                  date: cols[1] || '',
                  item: cols[2] || '',
                  description: cols[3] || '',
                  signature: cols[4] || '',
                });
              }
            });
          }

          if (imported.length > 0) {
            setActiveTab('jadual');
            setRecordRows((prev) => {
              const merged = [...prev, ...imported];
              savePeriodPayload(ownerProfile, merged);
              return merged;
            });
            triggerToast(`Berjaya mengimport ${imported.length} rekod daripada ${file.name}.`);
          }
        } catch {
          triggerToast('Gagal membaca fail rekod yang dibuka.');
        }
      });
    }

    // Dengar mesej daripada Service Worker (Background Sync & Periodic Sync)
    const handleSwMessage = (event: MessageEvent) => {
      if (event.data?.type === 'BACKGROUND_SYNC_COMPLETE') {
        setSaveStatus('Disimpan secara automatik ✓');
      }
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      return () => {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      };
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateOwnerField = (field: keyof OwnerProfile, value: string) => {
    const nextProfile = { ...ownerProfile, [field]: value };
    setOwnerProfile(nextProfile);
    savePeriodPayload(nextProfile, recordRows);
  };

  // Simpan baris rekod bagi bulan semasa
  const persistRows = (nextRows: MaintenanceRecordRow[]) => {
    setRecordRows(nextRows);
    savePeriodPayload(ownerProfile, nextRows);
    setRecordsRevision((r) => r + 1);
  };

  // Senarai semua rekod servis dari awal hingga terkini merentasi semua bulan dalam localStorage
  const allHistoricalRecords = useMemo(() => {
    const collected: (MaintenanceRecordRow & { periodKey: string })[] = [];
    const seenPeriods = new Set<string>();

    seenPeriods.add(periodMonthYear);
    recordRows.forEach((r, idx) => {
      collected.push({
        ...r,
        id: r.id || `row-${periodMonthYear}-${idx}`,
        periodKey: periodMonthYear,
      });
    });

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('sym_husky_records_')) continue;
        const pKey = key.replace('sym_husky_records_', '');
        if (seenPeriods.has(pKey)) continue;
        seenPeriods.add(pKey);

        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const list: Record<string, string>[] = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.records)
          ? parsed.records
          : [];

        list.forEach((rec, idx) => {
          collected.push({
            id: rec.id || `row-${pKey}-${idx}`,
            mileage: rec.mileage || '',
            date: rec.date || '',
            item: rec.item || '',
            description: rec.description ?? rec.desc ?? '',
            signature: rec.signature ?? rec.sign ?? '',
            periodKey: pKey,
          });
        });
      }
    } catch {
      // abaikan ralat bacaan localStorage
    }

    const nonEmpty = collected.filter(
      (r) =>
        r.mileage.trim() !== '' ||
        r.date.trim() !== '' ||
        r.item.trim() !== '' ||
        r.description.trim() !== ''
    );

    nonEmpty.sort((a, b) => {
      const dateA = a.date?.trim() || `${a.periodKey}-01`;
      const dateB = b.date?.trim() || `${b.periodKey}-01`;
      if (dateA !== dateB) {
        return dateA.localeCompare(dateB);
      }
      const kmA = parseFloat(a.mileage.replace(/[^0-9.]/g, '')) || 0;
      const kmB = parseFloat(b.mileage.replace(/[^0-9.]/g, '')) || 0;
      return kmA - kmB;
    });

    return nonEmpty;
  }, [recordRows, periodMonthYear, recordsRevision]);

  const displayedRecordRows: (MaintenanceRecordRow & { periodKey?: string })[] = showAllRecords
    ? allHistoricalRecords
    : recordRows.map((r) => ({ ...r, periodKey: periodMonthYear }));

  const addRecordRow = () => {
    const newRow: MaintenanceRecordRow = {
      id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      mileage: '',
      date: `${periodMonthYear}-${String(new Date().getDate()).padStart(2, '0')}`,
      item: '',
      description: '',
      signature: '',
    };
    if (showAllRecords) {
      setShowAllRecords(false);
    }
    persistRows([...recordRows, newRow]);
  };

  const applyServicePreset = (preset: (typeof SERVICE_PRESETS)[number]) => {
    const newRow: MaintenanceRecordRow = {
      id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      mileage: preset.mileage,
      date: `${periodMonthYear}-${String(new Date().getDate()).padStart(2, '0')}`,
      item: preset.item,
      description: preset.description,
      signature: 'Verified',
    };
    persistRows([...recordRows, newRow]);
    triggerToast(`Ditambah ke rekod ${periodMonthYear}: ${preset.label}`);
  };

  const updateRecordRow = (
    id: string,
    field: keyof MaintenanceRecordRow,
    value: string,
    targetPeriodKey?: string
  ) => {
    const pKey = targetPeriodKey || periodMonthYear;
    if (pKey === periodMonthYear) {
      const updated = recordRows.map((row) => (row.id === id ? { ...row, [field]: value } : row));
      persistRows(updated);
      return;
    }

    try {
      const storageKey = `sym_husky_records_${pKey}`;
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const list: MaintenanceRecordRow[] = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.records)
          ? parsed.records
          : [];
        const updatedList = list.map((row) =>
          row.id === id ? { ...row, [field]: value } : row
        );
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            meta: parsed?.meta || {
              modelCode: ownerProfile.modelCode,
              vin: ownerProfile.vinNumber,
              customerName: ownerProfile.customerName,
              tel: ownerProfile.telNumber,
            },
            records: updatedList,
          })
        );
        setRecordsRevision((r) => r + 1);
      }
    } catch {
      // abaikan
    }
  };

  const deleteRecordRow = (id: string, targetPeriodKey?: string) => {
    const pKey = targetPeriodKey || periodMonthYear;
    if (pKey === periodMonthYear) {
      const filtered = recordRows.filter((row) => row.id !== id);
      persistRows(filtered);
      return;
    }

    try {
      const storageKey = `sym_husky_records_${pKey}`;
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const list: MaintenanceRecordRow[] = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.records)
          ? parsed.records
          : [];
        const filteredList = list.filter((row) => row.id !== id);
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            meta: parsed?.meta || {
              modelCode: ownerProfile.modelCode,
              vin: ownerProfile.vinNumber,
              customerName: ownerProfile.customerName,
              tel: ownerProfile.telNumber,
            },
            records: filteredList,
          })
        );
        setRecordsRevision((r) => r + 1);
      }
    } catch {
      // abaikan
    }
  };

  const exportToCsv = () => {
    const headers = [
      'No',
      'Mileage (KM)',
      'Date',
      'Item (Repair / Maint.)',
      'Situation Description',
      'Personnel Signature',
    ];
    const sourceRows = showAllRecords ? allHistoricalRecords : recordRows;
    const rowsCsv = sourceRows.map((r, idx) => [
      idx + 1,
      `"${(r.mileage || '').replace(/"/g, '""')}"`,
      `"${(r.date || '').replace(/"/g, '""')}"`,
      `"${(r.item || '').replace(/"/g, '""')}"`,
      `"${(r.description || '').replace(/"/g, '""')}"`,
      `"${(r.signature || '').replace(/"/g, '""')}"`,
    ]);

    const periodLabel = showAllRecords ? 'SEMUA REKOD SERVIS (AWAL - TERKINI)' : periodMonthYear;
    const fileSuffix = showAllRecords ? 'Semua-Rekod' : periodMonthYear;

    const metaRows = [
      [`"SYM HUSKY CARE APP - REPAIR & MAINTENANCE RECORD SHEET (${periodLabel})"`],
      [
        `"Model Code: ${ownerProfile.modelCode}"`,
        `"VIN: ${ownerProfile.vinNumber || '-'}"`,
        `"Customer: ${ownerProfile.customerName || '-'}"`,
        `"TEL: ${ownerProfile.telNumber || '-'}"`,
      ],
      [],
      headers,
      ...rowsCsv,
    ];

    const csvString = metaRows.map((e) => e.join(',')).join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `SYM-Husky-Rekod-${fileSuffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast(`Fail CSV dimuat turun (SYM-Husky-Rekod-${fileSuffix}.csv)`);
  };

  const filteredPeriodicList = useMemo(() => {
    return PERIODIC_SCHEDULE_LIST.filter((row) => {
      const matchesSearch =
        row.item.toLowerCase().includes(scheduleSearch.toLowerCase()) ||
        row.note.toLowerCase().includes(scheduleSearch.toLowerCase());
      if (!matchesSearch) return false;
      if (scheduleCodeFilter === 'ALL') return true;
      const combinedCodes = `${row.k300} ${row.k1000} ${row.k3000} ${row.k6000} ${row.k12000}`;
      return combinedCodes.includes(scheduleCodeFilter);
    });
  }, [scheduleSearch, scheduleCodeFilter]);

  const filteredObdList = useMemo(() => {
    return OBD_CODES_LIST.filter((item) => {
      const matchCategory = obdCategory === 'Semua' || item.category === obdCategory;
      const q = obdSearch.toLowerCase();
      const matchQuery =
        item.code.toLowerCase().includes(q) ||
        item.component.toLowerCase().includes(q) ||
        item.cause.toLowerCase().includes(q) ||
        item.symptoms.toLowerCase().includes(q) ||
        item.action.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [obdSearch, obdCategory]);

  const activeFuse = useMemo(
    () => FUSE_SPECS.find((f) => f.id === selectedFuseId) || FUSE_SPECS[0],
    [selectedFuseId]
  );

  const activeIndicator = useMemo(
    () => METER_INDICATORS.find((m) => m.id === selectedIndicatorId) || METER_INDICATORS[0],
    [selectedIndicatorId]
  );

  const costSummary = useMemo(() => {
    const selectedItems = MAINTENANCE_COSTS_LIST.filter((c) => selectedCostIds.includes(c.id));
    const minTotal = selectedItems.reduce((acc, item) => acc + item.minPrice, 0);
    const maxTotal = selectedItems.reduce((acc, item) => acc + item.maxPrice, 0);
    return { selectedItems, minTotal, maxTotal };
  }, [selectedCostIds]);

  const toggleCostItem = (id: string) => {
    setSelectedCostIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectCostMilestone = (tag: '1k' | '5k' | '6k' | '12k' | 'cvt') => {
    const matchingIds = MAINTENANCE_COSTS_LIST.filter((c) => c.milestoneTags.includes(tag)).map(
      (c) => c.id
    );
    setSelectedCostIds(matchingIds);
  };

  const copySelectedCostsToRecord = () => {
    if (costSummary.selectedItems.length === 0) return;
    const itemNames = costSummary.selectedItems
      .map((i) => i.item.replace(/\s*\((1 UNIT|Labour Cost)\)$/i, ''))
      .join(' + ');
    const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(2));
    const estRange =
      costSummary.minTotal === costSummary.maxTotal
        ? `Jumlah Kos: RM ${costSummary.minTotal.toFixed(2)}`
        : `Anggaran Kos: RM ${fmt(costSummary.minTotal)} - RM ${fmt(costSummary.maxTotal)}`;
    const newRow: MaintenanceRecordRow = {
      id: `row-${Date.now()}`,
      mileage: ownerProfile.currentOdometer
        ? `${Number(ownerProfile.currentOdometer).toLocaleString()}`
        : '5000',
      date: `${periodMonthYear}-${String(new Date().getDate()).padStart(2, '0')}`,
      item: itemNames.slice(0, 120),
      description: `${estRange}. Ditambah daripada Kalkulator Kos Selenggara.`,
      signature: 'Owner',
    };
    persistRows([...recordRows, newRow]);
    handleSelectModule('jadual');
    triggerToast('Senarai servis telah dimasukkan ke dalam Jadual Selenggara!');
  };

  const toggleRideCheck = (id: string) => {
    setCheckedRideItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('sym_husky_preride_checks', JSON.stringify(next));
      } catch {
        // abaikan
      }
      return next;
    });
  };

  const activeModuleMeta = useMemo(
    () => MODULES_CONFIG.find((m) => m.id === activeTab) || null,
    [activeTab]
  );

  const renderScheduleCode = (code: string) => {
    if (!code) return <span className="text-[#8B84AD]">—</span>;
    if (code.startsWith('R') || code.startsWith('Tukar')) {
      return <span className="font-mono font-bold text-rose-700">{code}</span>;
    }
    if (code.startsWith('C')) {
      return <span className="font-mono font-bold text-emerald-700">{code}</span>;
    }
    if (code.includes('L')) {
      return <span className="font-mono font-bold text-amber-700">{code}</span>;
    }
    return <span className="font-mono font-bold text-sky-700">{code}</span>;
  };

  const renderActiveModuleContent = () => {
    switch (activeTab) {
      case 'jadual':
        return (
          <JadualModule
            periodMonthYear={periodMonthYear}
            setPeriodMonthYear={setPeriodMonthYear}
            ownerProfile={ownerProfile}
            updateOwnerField={updateOwnerField}
            displayedRecordRows={displayedRecordRows}
            showAllRecords={showAllRecords}
            setShowAllRecords={setShowAllRecords}
            allHistoricalRecords={allHistoricalRecords}
            saveStatus={saveStatus}
            addRecordRow={addRecordRow}
            applyServicePreset={applyServicePreset}
            updateRecordRow={updateRecordRow}
            deleteRecordRow={deleteRecordRow}
            exportToCsv={exportToCsv}
            scheduleSearch={scheduleSearch}
            setScheduleSearch={setScheduleSearch}
            scheduleCodeFilter={scheduleCodeFilter}
            setScheduleCodeFilter={setScheduleCodeFilter}
            filteredPeriodicList={filteredPeriodicList}
            renderScheduleCode={renderScheduleCode}
            triggerToast={triggerToast}
          />
        );
      case 'bateri':
        return (
          <BateriModule
            selectedFuseId={selectedFuseId}
            setSelectedFuseId={setSelectedFuseId}
            activeFuse={activeFuse}
            restingVoltage={restingVoltage}
            setRestingVoltage={setRestingVoltage}
            chargingVoltage={chargingVoltage}
            setChargingVoltage={setChargingVoltage}
          />
        );
      case 'meter':
        return (
          <MeterModule
            selectedIndicatorId={selectedIndicatorId}
            setSelectedIndicatorId={setSelectedIndicatorId}
            activeIndicator={activeIndicator}
          />
        );
      case 'obd':
        return (
          <ObdModule
            obdSearch={obdSearch}
            setObdSearch={setObdSearch}
            obdCategory={obdCategory}
            setObdCategory={setObdCategory}
            filteredObdList={filteredObdList}
            gpsPermission={gpsPermission}
            gpsLocationInfo={gpsLocationInfo}
            requestGpsPermission={requestGpsPermission}
            btPermission={btPermission}
            btDeviceName={btDeviceName}
            connectBluetoothELM={connectBluetoothELM}
            activateAllObdPermissions={activateAllObdPermissions}
            elmLogs={elmLogs}
            elmStatusText={elmStatusText}
            elmStatusColor={elmStatusColor}
            liveRPM={liveRPM}
            liveCoolant={liveCoolant}
            liveBattery={liveBattery}
            liveMIL={liveMIL}
            liveMILColor={liveMILColor}
            elmLogWindowRef={elmLogWindowRef}
            runECUScanSimulator={runECUScanSimulator}
            clearECUCodes={clearECUCodes}
          />
        );
      case 'aksesori':
        return (
          <AksesoriModule
            accessoryCategory={accessoryCategory}
            setAccessoryCategory={setAccessoryCategory}
            accessorySearch={accessorySearch}
            setAccessorySearch={setAccessorySearch}
            spotlightWatts={spotlightWatts}
            setSpotlightWatts={setSpotlightWatts}
            usbActive={usbActive}
            setUsbActive={setUsbActive}
            tpmsActive={tpmsActive}
            setTpmsActive={setTpmsActive}
          />
        );
      case 'masalah':
        return <MasalahModule />;
      case 'kos':
        return (
          <KosModule
            selectedCostIds={selectedCostIds}
            toggleCostItem={toggleCostItem}
            selectCostMilestone={selectCostMilestone}
            costSummary={costSummary}
            copySelectedCostsToRecord={copySelectedCostsToRecord}
          />
        );
      case 'grup':
        return (
          <GrupModule
            ownerProfile={ownerProfile}
            checkedRideItems={checkedRideItems}
            toggleRideCheck={toggleRideCheck}
            copiedInvite={copiedInvite}
            setCopiedInvite={setCopiedInvite}
            triggerToast={triggerToast}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_#F3E8FF_0%,_#FAF7FF_52%,_#ECFEFF_100%)] text-[#1E1B3A] font-sans">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Penunjuk Mod Luar Talian (PWA Offline Indicator) */}
      <OfflineIndicator />

      {/* Notifikasi Ringkas */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-white border border-violet-300 text-[#1E1B3A] px-4 py-3 rounded-2xl shadow-xl shadow-violet-900/10 flex items-center gap-2.5 text-xs font-semibold max-w-sm no-print">
          <CheckCircle2 className="w-4 h-4 text-violet-700 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PAPARAN MUKA HADAPAN (HOME): Logo + Tajuk + 8 Butang Modul */}
      {activeTab === null || !activeModuleMeta ? (
        <div className="min-h-screen flex flex-col justify-center py-10 px-4">
          <div className="max-w-5xl w-full mx-auto space-y-8">
            {/* 1. HEADER & LOGO MUKA HADAPAN (DIKUNCI SECARA LALAI) */}
            <header className="flex flex-col items-center text-center space-y-3.5">
              <div className="relative">
                <div className="relative w-44 h-44 rounded-full p-1 bg-gradient-to-tr from-violet-400 via-pink-300 to-sky-400 shadow-[0_14px_38px_-10px_rgba(139,92,246,0.35)]">
                  {!logoLoadError ? (
                    <img
                      src={BRAND_LOGO_URL}
                      alt="SYM Husky Malaysia Logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoLoadError(true)}
                      className="w-full h-full object-cover rounded-full bg-white select-none pointer-events-none"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center text-center p-3">
                      <span className="text-lg font-extrabold tracking-wider text-violet-800 font-display">
                        SYM HUSKY
                      </span>
                      <span className="text-[11px] text-rose-700 font-mono mt-0.5 font-semibold">
                        ADV 150 MY
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-violet-800 via-fuchsia-700 to-sky-700 bg-clip-text text-transparent font-display">
                  SYM Husky Care App
                </h1>
                <p className="text-xs sm:text-sm text-[#4C476B] font-medium tracking-wide">
                  Sistem Penjagaan & Panduan Komprehensif Pemilik
                </p>
                <div className="pt-2 flex justify-center">
                  <PWAInstallButton />
                </div>
              </div>
            </header>

            {/* 2. 8 BUTANG MODUL UTAMA — Setiap butang membawa ke modul tersendiri */}
            <section aria-label="Menu Utama 8 Modul">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {MODULES_CONFIG.map((mod) => {
                  const IconComponent = mod.icon;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      id={`btn-${mod.id}`}
                      onClick={() => handleSelectModule(mod.id)}
                      className={`menu-btn group flex flex-col items-center justify-center text-center p-4 sm:p-5 rounded-2xl border ${mod.cardBg} ${mod.cardBorder} ${mod.cardHover} shadow-sm shadow-violet-200/40 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer min-h-[124px]`}
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl ${mod.iconBg} ${mod.iconColor} flex items-center justify-center mb-3 transition-transform duration-150 group-hover:scale-105`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </span>
                      <span className="text-sm font-bold text-[#1E1B3A] leading-snug whitespace-nowrap">
                        {mod.label}
                      </span>
                      <span className="text-[11px] text-[#57507A] font-medium mt-1 line-clamp-1">
                        {mod.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex justify-center">
                <a
                  href="https://pejabat.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-[#F3EEFF] hover:bg-[#EAE1FF] text-violet-900 border border-violet-200/90 hover:border-violet-400/80 text-sm font-bold shadow-sm shadow-violet-200/50 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150"
                >
                  <span>Buka Direktori Pejabat</span>
                  <ExternalLink className="w-4 h-4 text-violet-700 shrink-0" />
                </a>
              </div>
            </section>
          </div>
        </div>
      ) : (
        /* PAPARAN MODUL PENUH DENGAN BUTANG HOME & PENUKAR MODUL */
        <ModuleLayout
          activeModule={activeModuleMeta}
          onGoHome={handleGoHome}
          onSelectModule={handleSelectModule}
        >
          {renderActiveModuleContent()}
        </ModuleLayout>
      )}
    </div>
  );
}
